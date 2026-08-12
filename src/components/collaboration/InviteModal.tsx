import React, { useState } from "react";
import { UserPlus, Copy, Check, Shield, Mail, Globe, X, Sparkles } from "lucide-react";
import { Project, Collaborator } from "../../types";

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  onInviteCollaborator: (collaborator: Collaborator) => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({
  isOpen,
  onClose,
  project,
  onInviteCollaborator
}) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"Editor" | "Viewer">("Editor");
  const [copiedLink, setCopiedLink] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const shareableUrl = `https://aqenix.ai/workspace/shared/${project.id}?access_token=token_${project.id.slice(0, 6)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSendInvite = () => {
    if (!email.trim()) return;

    const displayName = name.trim() || email.split("@")[0];

    const newCol: Collaborator = {
      id: `col_${Date.now()}`,
      name: displayName,
      email,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80`,
      role,
      status: "Online",
      lastActive: "Just now"
    };

    onInviteCollaborator(newCol);
    setSuccessMsg(`Invitation sent to ${email} as ${role}!`);
    setEmail("");
    setName("");

    setTimeout(() => {
      setSuccessMsg("");
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="aqenix-glass-card border-red-500/40 w-full max-w-lg rounded-3xl p-6 space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.25)] relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-orbitron font-bold text-base text-white">
                Share Project & Invite Team
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Project: <span className="text-red-400 font-bold">{project.name}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Copy Shareable Link Bar */}
        <div className="bg-black/80 p-3.5 rounded-2xl border border-white/10 space-y-2">
          <label className="text-[11px] font-mono text-slate-400 uppercase flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-cyan-400" /> Shareable Workspace URL
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareableUrl}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs shrink-0 flex items-center gap-1.5 transition-all"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct Email Invite Form */}
        <div className="space-y-4 pt-1">
          <h4 className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-red-400" /> Invite Collaborator via Email
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">
                Collaborator Name
              </label>
              <input
                type="text"
                placeholder="e.g. Sarah Chen"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1">
                Role Permission
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "Editor" | "Viewer")}
                className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="Editor">Editor (Full Edit & Comment)</option>
                <option value="Viewer">Viewer (Read & Comment Only)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-slate-400 block mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. sarah.chen@aqenix.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {successMsg && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" /> {successMsg}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-mono font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSendInvite}
              disabled={!email.trim()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-mono font-bold text-xs disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              Send Invite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
