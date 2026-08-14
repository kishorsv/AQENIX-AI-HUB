import { SearchHistoryItem, NavSection } from "../types";

const SEARCH_HISTORY_KEY = "aqenix_search_history_v1";

const INITIAL_SEARCH_HISTORY: SearchHistoryItem[] = [
  {
    id: "search_1",
    query: "India's lunar & Mars space programs 2026",
    section: "research",
    studioName: "Deep Research",
    timestamp: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
  },
  {
    id: "search_2",
    query: "Futuristic orbital space station artwork 4k",
    section: "image",
    studioName: "Image Studio",
    timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: "search_3",
    query: "TypeScript async pipeline queue implementation",
    section: "coding",
    studioName: "Coding Studio",
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
  {
    id: "search_4",
    query: "Space mission telemetry report summary",
    section: "pdf",
    studioName: "PDF Studio",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "search_5",
    query: "Global Space Exploration pitch deck",
    section: "presentation",
    studioName: "Presentation",
    timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
];

/**
 * Retrieves the search history list (max 10 items)
 */
export function getSearchHistory(): SearchHistoryItem[] {
  if (typeof window === "undefined") return INITIAL_SEARCH_HISTORY.slice(0, 10);

  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (!raw) {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(INITIAL_SEARCH_HISTORY));
      return INITIAL_SEARCH_HISTORY.slice(0, 10);
    }
    const parsed: SearchHistoryItem[] = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(INITIAL_SEARCH_HISTORY));
      return INITIAL_SEARCH_HISTORY.slice(0, 10);
    }

    return parsed
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10);
  } catch (err) {
    console.warn("[SearchHistory] Failed to parse search history:", err);
    return INITIAL_SEARCH_HISTORY.slice(0, 10);
  }
}

/**
 * Record a new search query across any studio
 */
export function recordSearchQuery(
  query: string,
  section: NavSection,
  studioName?: string
): void {
  if (!query || !query.trim() || typeof window === "undefined") return;

  const trimmed = query.trim();
  // Don't record very short or single character queries
  if (trimmed.length < 2) return;

  try {
    const current = getSearchHistory();
    const nowIso = new Date().toISOString();

    const newItem: SearchHistoryItem = {
      id: `search_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      query: trimmed,
      section,
      studioName: studioName || formatStudioName(section),
      timestamp: nowIso,
    };

    // Remove duplicates with exact same query string (case-insensitive)
    const filtered = current.filter(
      (item) => item.query.toLowerCase() !== trimmed.toLowerCase()
    );

    // Keep max 10
    const updated = [newItem, ...filtered].slice(0, 10);

    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("aqenix-search-history-updated"));
  } catch (err) {
    console.warn("[SearchHistory] Failed to record search query:", err);
  }
}

/**
 * Remove a specific search item from history by ID
 */
export function removeSearchHistoryItem(id: string): void {
  if (typeof window === "undefined") return;

  try {
    const current = getSearchHistory();
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("aqenix-search-history-updated"));
  } catch (err) {
    console.warn("[SearchHistory] Failed to remove item:", err);
  }
}

/**
 * Clear all search history
 */
export function clearSearchHistory(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify([]));
    window.dispatchEvent(new CustomEvent("aqenix-search-history-updated"));
  } catch (err) {
    console.warn("[SearchHistory] Failed to clear history:", err);
  }
}

function formatStudioName(section: NavSection): string {
  switch (section) {
    case "chat":
      return "AI Chat";
    case "image":
      return "Image Studio";
    case "pdf":
      return "PDF Studio";
    case "presentation":
      return "Presentation";
    case "writer":
      return "AI Writer";
    case "coding":
      return "Coding Studio";
    case "research":
      return "Deep Research";
    case "study":
      return "Study Hub";
    case "voice":
      return "Voice Studio";
    case "video":
      return "Video Studio";
    case "document-analyzer":
      return "Doc Analyzer";
    case "agents":
      return "Agents Studio";
    case "workflow":
      return "Workflows";
    case "projects":
      return "Projects";
    default:
      return "Studio";
  }
}
