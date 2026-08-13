import { WorkspaceExportData } from "./exportService";

const OFFLINE_WORKSPACE_KEY = "aqenix_offline_cached_workspace_v1";
const LAST_SYNC_KEY = "aqenix_offline_last_sync_timestamp";

export interface OfflineStatus {
  isOnline: boolean;
  isServiceWorkerRegistered: boolean;
  lastSyncedAt: string | null;
  cachedProjectCount: number;
  cachedAssetCount: number;
}

/**
 * Registers the Service Worker if supported by browser
 */
export function registerServiceWorker(onUpdateFound?: () => void): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    console.log("[OfflineService] Service Worker not supported in this browser.");
    return Promise.resolve(null);
  }

  return navigator.serviceWorker
    .register("/sw.js", { scope: "/" })
    .then((registration) => {
      console.log("[OfflineService] ServiceWorker registered with scope:", registration.scope);

      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker) {
          installingWorker.onstatechange = () => {
            if (installingWorker.state === "installed") {
              if (navigator.serviceWorker.controller) {
                console.log("[OfflineService] New content is available; please refresh.");
                if (onUpdateFound) onUpdateFound();
              } else {
                console.log("[OfflineService] Content is cached for offline use.");
              }
            }
          };
        }
      };

      return registration;
    })
    .catch((error) => {
      console.warn("[OfflineService] ServiceWorker registration failed:", error);
      return null;
    });
}

/**
 * Save current workspace data into LocalStorage and post to ServiceWorker data cache
 */
export function cacheWorkspaceDataLocally(workspaceData: WorkspaceExportData): void {
  try {
    const timestamp = new Date().toISOString();
    const payload = {
      timestamp,
      workspaceData,
    };

    localStorage.setItem(OFFLINE_WORKSPACE_KEY, JSON.stringify(payload));
    localStorage.setItem(LAST_SYNC_KEY, timestamp);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("aqenix-workspace-cached", { detail: { timestamp } }));
    }

    // Also notify Service Worker to store data blob
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: "CACHE_WORKSPACE",
        payload,
      });
    }
  } catch (err) {
    console.warn("[OfflineService] Failed to cache workspace data locally:", err);
  }
}

/**
 * Load cached workspace data when offline
 */
export function getCachedWorkspaceData(): { workspaceData: WorkspaceExportData | null; lastSyncedAt: string | null } {
  try {
    const raw = localStorage.getItem(OFFLINE_WORKSPACE_KEY);
    const lastSyncedAt = localStorage.getItem(LAST_SYNC_KEY);

    if (!raw) {
      return { workspaceData: null, lastSyncedAt: null };
    }

    const parsed = JSON.parse(raw);
    return {
      workspaceData: parsed.workspaceData || null,
      lastSyncedAt: parsed.timestamp || lastSyncedAt || null,
    };
  } catch (err) {
    console.warn("[OfflineService] Failed to parse cached workspace data:", err);
    return { workspaceData: null, lastSyncedAt: null };
  }
}

/**
 * Get offline status metadata
 */
export function getOfflineMetadata(): { lastSyncedAt: string | null; projectCount: number; totalAssets: number } {
  const { workspaceData, lastSyncedAt } = getCachedWorkspaceData();
  if (!workspaceData) {
    return { lastSyncedAt: null, projectCount: 0, totalAssets: 0 };
  }

  const projectCount = workspaceData.projects?.length || 0;
  const convs = workspaceData.conversations?.length || 0;
  const docs = workspaceData.pdfDocs?.length || 0;
  const decks = workspaceData.presentations?.length || 0;
  const reports = workspaceData.reports?.length || 0;
  const study = workspaceData.studyDecks?.length || 0;
  const images = workspaceData.images?.length || 0;

  return {
    lastSyncedAt,
    projectCount,
    totalAssets: convs + docs + decks + reports + study + images,
  };
}
