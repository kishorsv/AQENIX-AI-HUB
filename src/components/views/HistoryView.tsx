import React, { useState } from "react";
import { ActivityItem } from "../../types";
import { History, Search, Star, Trash2, Filter } from "lucide-react";

interface HistoryViewProps {
  activities: ActivityItem[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ activities: initialLogs }) => {
  const [logs, setLogs] = useState<ActivityItem[]>(initialLogs);
  const [search, setSearch] = useState("");

  const filteredLogs = logs.filter((l) => l.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <History className="w-6 h-6 text-indigo-400" />
            <span>Activity Logs & History</span>
          </h1>
          <p className="text-xs text-slate-400">
            Audit history of all generated content, universal prompts, and AI studio runs
          </p>
        </div>

        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activity..."
            className="w-full bg-slate-900 text-xs text-slate-200 placeholder-slate-500 pl-8 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-3">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div>
              <div className="font-bold text-xs text-slate-200">{log.title}</div>
              <div className="text-[11px] text-slate-400">Studio: {log.studioType}</div>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              {new Date(log.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
