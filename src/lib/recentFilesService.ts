import { RecentFileItem, NavSection } from "../types";

const RECENT_FILES_KEY = "aqenix_recent_files_v1";

const DEFAULT_RECENT_FILES: RecentFileItem[] = [
  {
    id: "doc_1",
    title: "Space Mission Technical Report.pdf",
    type: "pdf",
    section: "pdf",
    subtitle: "PDF Document • 12 pages",
    accessedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    projectId: "prj_space",
  },
  {
    id: "pres_01",
    title: "Global Space Missions 2026",
    type: "presentation",
    section: "presentation",
    subtitle: "Presentation Deck • 4 slides",
    accessedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    projectId: "prj_space",
  },
  {
    id: "img_01",
    title: "Futuristic Space Station Artwork",
    type: "image",
    section: "image",
    subtitle: "16:9 Image Studio Render",
    accessedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    projectId: "prj_space",
  },
  {
    id: "rep_1",
    title: "India's Space Program 2026",
    type: "research",
    section: "research",
    subtitle: "Deep Research Report",
    accessedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    projectId: "prj_space",
  },
  {
    id: "conv_1",
    title: "Space Exploration Strategy Chat",
    type: "chat",
    section: "chat",
    subtitle: "AI Chat • Gemini 3.6 Flash",
    accessedAt: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    projectId: "prj_space",
  },
];

/**
 * Get top 5 recent files from LocalStorage or default initial state
 */
export function getRecentFiles(): RecentFileItem[] {
  if (typeof window === "undefined") return DEFAULT_RECENT_FILES.slice(0, 5);

  try {
    const raw = localStorage.getItem(RECENT_FILES_KEY);
    if (!raw) {
      localStorage.setItem(RECENT_FILES_KEY, JSON.stringify(DEFAULT_RECENT_FILES));
      return DEFAULT_RECENT_FILES.slice(0, 5);
    }
    const parsed: RecentFileItem[] = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(RECENT_FILES_KEY, JSON.stringify(DEFAULT_RECENT_FILES));
      return DEFAULT_RECENT_FILES.slice(0, 5);
    }

    // Sort by accessedAt descending
    return parsed
      .sort((a, b) => new Date(b.accessedAt).getTime() - new Date(a.accessedAt).getTime())
      .slice(0, 5);
  } catch (err) {
    console.warn("[RecentFiles] Failed to load recent files:", err);
    return DEFAULT_RECENT_FILES.slice(0, 5);
  }
}

/**
 * Record a file/item as recently accessed
 */
export function recordRecentAccess(
  item: Omit<RecentFileItem, "accessedAt"> & { accessedAt?: string }
): void {
  if (typeof window === "undefined") return;

  try {
    const current = getRecentFiles();
    const nowIso = item.accessedAt || new Date().toISOString();

    const newItem: RecentFileItem = {
      ...item,
      accessedAt: nowIso,
    };

    // Remove existing entry with same ID or same title to avoid duplicates
    const filtered = current.filter(
      (f) => f.id !== item.id && f.title.toLowerCase() !== item.title.toLowerCase()
    );

    // Unshift new item to top
    const updated = [newItem, ...filtered].slice(0, 10);

    localStorage.setItem(RECENT_FILES_KEY, JSON.stringify(updated));

    // Dispatch update event for listeners like Sidebar
    window.dispatchEvent(new CustomEvent("aqenix-recent-files-updated"));
  } catch (err) {
    console.warn("[RecentFiles] Failed to record access:", err);
  }
}

/**
 * Remove a file from recent items by ID
 */
export function removeRecentFile(id: string): void {
  if (typeof window === "undefined") return;

  try {
    const current = getRecentFiles();
    const updated = current.filter((f) => f.id !== id);
    localStorage.setItem(RECENT_FILES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("aqenix-recent-files-updated"));
  } catch (err) {
    console.warn("[RecentFiles] Failed to remove recent file:", err);
  }
}

/**
 * Helper to format ISO timestamp into concise relative time string (e.g. "2m ago", "1h ago")
 */
export function formatRelativeTime(isoString: string): string {
  try {
    const past = new Date(isoString).getTime();
    const now = Date.now();
    const diffSec = Math.floor((now - past) / 1000);

    if (diffSec < 30) return "Just now";
    if (diffSec < 60) return `${diffSec}s ago`;
    if (diffSec < 3600) {
      const m = Math.floor(diffSec / 60);
      return `${m}m ago`;
    }
    if (diffSec < 86400) {
      const h = Math.floor(diffSec / 3600);
      return `${h}h ago`;
    }
    const d = Math.floor(diffSec / 86400);
    return `${d}d ago`;
  } catch {
    return "Recently";
  }
}
