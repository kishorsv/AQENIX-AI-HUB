import React, { useState, useRef, useEffect } from "react";
import { Collaborator } from "../../types";
import { Users, UserPlus, Zap, Eye, Edit3, Shield, CheckCircle2, ChevronDown, Sparkles } from "lucide-react";

interface CollaboratorsBadgeProps {
  collaborators?: Collaborator[];
  onInviteClick?: () => void;
  onSimulateActivity?: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const CollaboratorsBadge: React.FC<CollaboratorsBadgeProps> = ({
  collaborators = [],
  onInviteClick,
  onSimulateActivity,
  size = "md",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close popover on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeCollaborators = collaborators.filter(
    (c) => c.status === "Online" || c.status === "Viewing Asset" || c.status === "Generating"
  );

  const displayCollaborators = collaborators.slice(0, 4);
  const overflowCount = Math.max(0, collaborators.length - 4);

  const getStatusColor = (status: Collaborator["status"]) => {
    switch (status) {
      case "Online":
        return { bg: "bg-emerald-500", ring: "ring-emerald-500/30", text: "text-emerald-400" };
      case "Viewing Asset":
        return { bg: "bg-purple-500", ring: "ring-purple-500/30", text: "text-purple-400" };
      case "Generating":
        return { bg: "bg-red-500", ring: "ring-red-500/30", text: "text-red-400" };
      case "Away":
        return { bg: "bg-amber-500", ring: "ring-amber-500/30", text: "text-amber-400" };
      default:
        return { bg: "bg-slate-500", ring: "ring-slate-500/30", text: "text-slate-400" };
    }
  };

  const getRoleBadgeClass = (role: Collaborator["role"]) => {
    switch (role) {
      case "Owner":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "Editor":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
      case "Viewer":
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
      default:
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
    }
  };

  const getStatusIcon = (status: Collaborator["status"]) => {
    switch (status) {
      case "Viewing Asset":
        return <Eye className="w-3 h-3 text-purple-400" />;
      case "Generating":
        return <Sparkles className="w-3 h-3 text-red-400 animate-spin" />;
      case "Online":
        return <CheckCircle2 className="w-3 h-3 text-emerald-400" />;
      default:
        return null;
    }
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Collaborators Trigger Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center gap-2.5 bg-black/70 hover:bg-black/90 border border-white/15 hover:border-red-500/50 rounded-2xl transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_25px_rgba(239,68,68,0.2)] focus:outline-none ${
          size === "sm" ? "p-1.5 px-2.5 text-xs" : size === "lg" ? "p-3 px-4 text-sm" : "p-2 px-3 text-xs"
        }`}
        title="View active project collaborators"
      >
        {/* Active Pulse Status Indicator */}
        <div className="relative flex items-center justify-center shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="absolute w-4 h-4 rounded-full bg-emerald-500/40 animate-ping" />
        </div>

        {/* Avatar Stack Facepile */}
        <div className="flex -space-x-2.5 items-center overflow-hidden">
          {displayCollaborators.map((col) => {
            const statusStyle = getStatusColor(col.status);
            return (
              <div
                key={col.id}
                className="relative shrink-0 group/avatar"
              >
                <img
                  src={col.avatar}
                  alt={col.name}
                  className="inline-block h-7 w-7 rounded-full object-cover ring-2 ring-slate-950 transition-transform duration-200 group-hover/avatar:scale-110 group-hover/avatar:z-10"
                />
                <span
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-950 ${statusStyle.bg}`}
                />
              </div>
            );
          })}

          {overflowCount > 0 && (
            <div className="h-7 w-7 rounded-full bg-slate-900 border border-white/20 flex items-center justify-center text-[10px] font-mono font-bold text-slate-300 ring-2 ring-slate-950 shrink-0">
              +{overflowCount}
            </div>
          )}
        </div>

        {/* Collaborators Text Summary */}
        <div className="flex items-center gap-1.5 font-mono text-slate-200">
          <Users className="w-3.5 h-3.5 text-red-400 group-hover:text-red-300 transition-colors" />
          <span className="font-bold">
            {activeCollaborators.length > 0 ? `${activeCollaborators.length} Active` : `${collaborators.length} Members`}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-red-400" : "group-hover:text-slate-200"
            }`}
          />
        </div>
      </button>

      {/* Expanded Collaborators Popover */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-slate-950/95 border border-red-500/40 rounded-3xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(239,68,68,0.2)] backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-200 space-y-4 font-sans">
          {/* Popover Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-red-600/20 border border-red-500/40">
                <Users className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <h3 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                  Active Workspace Collaborators
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  {activeCollaborators.length} active currently viewing or editing
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Pulse
            </span>
          </div>

          {/* Active Collaborators List */}
          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
            {collaborators.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-500 font-mono">
                No active collaborators currently in workspace.
              </div>
            ) : (
              collaborators.map((c) => {
                const statusStyle = getStatusColor(c.status);
                const isUserActive = c.status === "Online" || c.status === "Viewing Asset" || c.status === "Generating";

                return (
                  <div
                    key={c.id}
                    className={`p-2.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isUserActive
                        ? "bg-slate-900/90 border-slate-800 hover:border-slate-700"
                        : "bg-slate-950/50 border-white/5 opacity-70"
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      {/* Avatar with Status Ring */}
                      <div className="relative shrink-0">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-800"
                        />
                        <span
                          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-950 ${statusStyle.bg}`}
                        />
                      </div>

                      {/* Name & Role */}
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-100 truncate">
                            {c.name}
                          </span>
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${getRoleBadgeClass(
                              c.role
                            )}`}
                          >
                            {c.role}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate">{c.email}</p>
                      </div>
                    </div>

                    {/* Status & Last Active */}
                    <div className="text-right shrink-0 font-mono space-y-0.5">
                      <div className="flex items-center justify-end gap-1 text-[10px] font-semibold">
                        {getStatusIcon(c.status)}
                        <span className={statusStyle.text}>{c.status}</span>
                      </div>
                      <div className="text-[9px] text-slate-500">{c.lastActive}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Quick Action Footer Buttons */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            {onSimulateActivity && (
              <button
                onClick={() => {
                  onSimulateActivity();
                }}
                className="flex-1 py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-amber-500/40 rounded-xl text-[11px] font-mono font-bold text-slate-300 hover:text-amber-300 flex items-center justify-center gap-1.5 transition-all"
                title="Simulate team member event"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Simulate Event</span>
              </button>
            )}

            {onInviteClick && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onInviteClick();
                }}
                className="flex-1 py-2 px-3 bg-red-600 hover:bg-red-500 text-white rounded-xl text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Invite Team</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
