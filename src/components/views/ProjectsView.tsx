import React, { useState } from "react";
import { CollaboratorsBadge } from "../collaboration/CollaboratorsBadge";
import {
  Project,
  ProjectStatus,
  Collaborator,
  AssetComment,
  RealtimeProjectActivity
} from "../../types";
import {
  FolderKanban,
  Plus,
  Sparkles,
  FolderPlus,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Users,
  UserPlus,
  Activity,
  Presentation,
  BookOpen,
  Code,
  GraduationCap,
  CheckCircle2,
  Clock,
  Calendar,
  Send,
  Share2,
  Zap,
  Globe,
  Tag,
  ChevronRight,
  ShieldAlert,
  Trash2,
  Edit2
} from "lucide-react";
import { db } from "../../lib/mockDatabase";
import { InviteModal } from "../collaboration/InviteModal";
import { AssetCommentDrawer } from "../collaboration/AssetCommentDrawer";

interface ProjectsViewProps {
  projects: Project[];
  activeProjectId?: string;
  onSelectProject: (id?: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects: initialProjects,
  activeProjectId,
  onSelectProject,
}) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  // New Project Form State
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#6366f1");

  // Active View Tab inside project detail
  const [activeTab, setActiveTab] = useState<"assets" | "team" | "activity">("assets");
  const [assetFilter, setAssetFilter] = useState<string>("all");

  // Collaboration State
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [selectedAssetForComment, setSelectedAssetForComment] = useState<any | null>(null);
  const [isCommentDrawerOpen, setIsCommentDrawerOpen] = useState(false);
  const [realtimeNotification, setRealtimeNotification] = useState<string | null>(null);

  // Selected Project
  const selectedProject = projects.find((p) => p.id === activeProjectId);

  // Date Formatter Helper
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "N/A";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Helper: Create project
  const handleCreateProject = () => {
    if (!name.trim()) return;

    const now = new Date().toISOString();
    const newP: Project = {
      id: `proj_${Date.now()}`,
      name,
      description,
      createdAt: now,
      updatedAt: now,
      lastModified: now,
      assetCount: 0,
      color,
      status: "In Progress",
      collaborators: [
        {
          id: `col_user`,
          name: db.user.name,
          email: db.user.email,
          avatar: db.user.avatar,
          role: "Owner",
          status: "Online",
          lastActive: "Just now"
        }
      ],
      activities: [
        {
          id: `act_${Date.now()}`,
          projectId: `proj_${Date.now()}`,
          user: { name: db.user.name, avatar: db.user.avatar },
          action: "created this project container workspace",
          timestamp: "Just now",
          badgeType: "status"
        }
      ],
      comments: []
    };

    setProjects([newP, ...projects]);
    setName("");
    setDescription("");
    onSelectProject(newP.id);
  };

  // Helper: Change Project Status
  const handleStatusChange = (projectId: string, newStatus: ProjectStatus) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const oldStatus = p.status || "In Progress";
          const newAct: RealtimeProjectActivity = {
            id: `act_${Date.now()}`,
            projectId,
            user: { name: db.user.name, avatar: db.user.avatar },
            action: `updated project status from '${oldStatus}' to '${newStatus}'`,
            timestamp: "Just now",
            badgeType: "status"
          };
          const now = new Date().toISOString();
          return {
            ...p,
            status: newStatus,
            updatedAt: now,
            lastModified: now,
            activities: [newAct, ...(p.activities || [])]
          };
        }
        return p;
      })
    );

    triggerRealtimeToast(`Project status updated to ${newStatus}`);
  };

  // Helper: Add collaborator
  const handleInviteCollaborator = (newCol: Collaborator) => {
    if (!activeProjectId) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          const newAct: RealtimeProjectActivity = {
            id: `act_${Date.now()}`,
            projectId: activeProjectId,
            user: { name: db.user.name, avatar: db.user.avatar },
            action: `invited ${newCol.name} (${newCol.email}) as ${newCol.role}`,
            timestamp: "Just now",
            badgeType: "share"
          };
          return {
            ...p,
            collaborators: [...(p.collaborators || []), newCol],
            activities: [newAct, ...(p.activities || [])]
          };
        }
        return p;
      })
    );

    triggerRealtimeToast(`Invited ${newCol.name} to project`);
  };

  // Helper: Simulate live team update
  const handleSimulateTeamUpdate = () => {
    if (!selectedProject) return;

    const mockActions = [
      {
        user: { name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80" },
        action: "added a comment on 'Global Space Missions' presentation deck",
        badgeType: "comment" as const
      },
      {
        user: { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80" },
        action: "generated a new 8K Cyberpunk Developer Image asset",
        badgeType: "generation" as const
      },
      {
        user: { name: "David Miller", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80" },
        action: "marked comment on Space Station artwork as Resolved",
        badgeType: "status" as const
      }
    ];

    const randomEvent = mockActions[Math.floor(Math.random() * mockActions.length)];

    const newAct: RealtimeProjectActivity = {
      id: `act_${Date.now()}`,
      projectId: selectedProject.id,
      user: randomEvent.user,
      action: randomEvent.action,
      timestamp: "Just now",
      badgeType: randomEvent.badgeType
    };

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === selectedProject.id) {
          return {
            ...p,
            activities: [newAct, ...(p.activities || [])]
          };
        }
        return p;
      })
    );

    triggerRealtimeToast(`⚡ Real-time update: ${randomEvent.user.name} ${randomEvent.action}`);
  };

  const triggerRealtimeToast = (msg: string) => {
    setRealtimeNotification(msg);
    setTimeout(() => setRealtimeNotification(null), 3500);
  };

  // Comments Management inside selected project
  const handleAddComment = (assetId: string, text: string) => {
    if (!activeProjectId || !selectedProject) return;

    const newComment: AssetComment = {
      id: `cmt_${Date.now()}`,
      projectId: activeProjectId,
      assetId,
      assetType: selectedAssetForComment?.type || "image",
      assetTitle: selectedAssetForComment?.title || "Asset",
      author: {
        name: db.user.name,
        avatar: db.user.avatar,
        email: db.user.email,
        role: "Owner"
      },
      text,
      timestamp: "Just now",
      resolved: false,
      reactions: [],
      replies: []
    };

    const newAct: RealtimeProjectActivity = {
      id: `act_${Date.now()}`,
      projectId: activeProjectId,
      user: { name: db.user.name, avatar: db.user.avatar },
      action: `commented on asset '${newComment.assetTitle}'`,
      timestamp: "Just now",
      badgeType: "comment"
    };

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          return {
            ...p,
            comments: [newComment, ...(p.comments || [])],
            activities: [newAct, ...(p.activities || [])]
          };
        }
        return p;
      })
    );
  };

  const handleAddReply = (commentId: string, text: string) => {
    if (!activeProjectId) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          const updatedComments = (p.comments || []).map((c) => {
            if (c.id === commentId) {
              const newReply = {
                id: `rep_${Date.now()}`,
                author: { name: db.user.name, avatar: db.user.avatar },
                text,
                timestamp: "Just now"
              };
              return { ...c, replies: [...(c.replies || []), newReply] };
            }
            return c;
          });
          return { ...p, comments: updatedComments };
        }
        return p;
      })
    );
  };

  const handleToggleResolve = (commentId: string) => {
    if (!activeProjectId) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          const updatedComments = (p.comments || []).map((c) => {
            if (c.id === commentId) {
              return { ...c, resolved: !c.resolved };
            }
            return c;
          });
          return { ...p, comments: updatedComments };
        }
        return p;
      })
    );
  };

  const handleAddReaction = (commentId: string, emoji: string) => {
    if (!activeProjectId) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          const updatedComments = (p.comments || []).map((c) => {
            if (c.id === commentId) {
              const existingReactions = c.reactions || [];
              const reactionIndex = existingReactions.findIndex((r) => r.emoji === emoji);

              let newReactions = [...existingReactions];
              if (reactionIndex > -1) {
                const r = newReactions[reactionIndex];
                if (r.users.includes(db.user.name)) {
                  r.users = r.users.filter((u) => u !== db.user.name);
                  r.count = r.users.length;
                } else {
                  r.users.push(db.user.name);
                  r.count = r.users.length;
                }
              } else {
                newReactions.push({ emoji, count: 1, users: [db.user.name] });
              }

              return { ...c, reactions: newReactions };
            }
            return c;
          });
          return { ...p, comments: updatedComments };
        }
        return p;
      })
    );
  };

  // Compile all generated assets for the selected project
  const getProjectAssets = (projId: string) => {
    const images = db.images
      .filter((i) => i.projectId === projId)
      .map((i) => ({
        id: i.id,
        type: "image" as const,
        title: i.prompt,
        previewUrl: i.imageUrl,
        description: i.enhancedPrompt || i.prompt,
        details: [`Size: ${i.imageSize}`, `Ratio: ${i.aspectRatio}`, `Created: ${new Date(i.createdAt).toLocaleDateString()}`]
      }));

    const presentations = db.presentations
      .filter((pr) => pr.projectId === projId)
      .map((pr) => ({
        id: pr.id,
        type: "presentation" as const,
        title: pr.title,
        description: pr.topic,
        details: [`Slides: ${pr.slides.length}`, `Theme: ${pr.theme}`, `Created: ${new Date(pr.createdAt).toLocaleDateString()}`]
      }));

    const docs = db.documents
      .filter((d) => d.projectId === projId)
      .map((d) => ({
        id: d.id,
        type: "pdf" as const,
        title: d.title,
        description: d.summary,
        details: [`Pages: ${d.pageCount}`, `Created: ${new Date(d.createdAt).toLocaleDateString()}`]
      }));

    const reports = db.researchReports
      .filter((r) => r.projectId === projId)
      .map((r) => ({
        id: r.id,
        type: "research" as const,
        title: r.topic,
        description: r.summary,
        details: [`Sources: ${r.sources.length}`, `Key Findings: ${r.keyFindings.length}`]
      }));

    const chats = db.conversations
      .filter((c) => c.projectId === projId)
      .map((c) => ({
        id: c.id,
        type: "chat" as const,
        title: c.title,
        description: c.messages[c.messages.length - 1]?.content || "Chat conversation",
        details: [`Model: ${c.model}`, `Messages: ${c.messages.length}`]
      }));

    const studyDecks = db.studyDecks
      .filter((s) => s.projectId === projId)
      .map((s) => ({
        id: s.id,
        type: "study" as const,
        title: s.title,
        description: s.notes,
        details: [`Flashcards: ${s.flashcards.length}`, `Quiz MCQs: ${s.quiz.length}`]
      }));

    return [...images, ...presentations, ...docs, ...reports, ...chats, ...studyDecks];
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300 relative">
      {/* Real-time Event Toast Banner */}
      {realtimeNotification && (
        <div className="fixed top-20 right-8 z-50 bg-slate-900 border border-red-500/80 text-white font-mono text-xs px-4 py-3 rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.4)] flex items-center gap-3 animate-in slide-in-from-top-4 duration-200">
          <Zap className="w-4 h-4 text-red-400 animate-pulse" />
          <span>{realtimeNotification}</span>
        </div>
      )}

      {/* Main Page Title Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-orbitron font-bold text-white flex items-center gap-2.5">
            <FolderKanban className="w-7 h-7 text-red-500" />
            <span>Collaboration Workspace & Projects</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-time multi-user team hub, asset feedback commenting, and activity tracking
          </p>
        </div>

        {selectedProject && (
          <button
            onClick={() => onSelectProject(undefined)}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-mono text-xs border border-white/10 transition-all flex items-center gap-1.5"
          >
            ← View All Projects
          </button>
        )}
      </div>

      {/* Selected Project Workspace Banner */}
      {selectedProject ? (
        <div className="space-y-6">
          {/* Project Details Banner */}
          <div className="aqenix-glass-card border-red-500/30 rounded-3xl p-6 space-y-6 relative overflow-hidden shadow-[0_0_40px_rgba(239,68,68,0.15)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-start gap-4">
                <span
                  className="w-5 h-5 rounded-full mt-1 shrink-0 ring-4 ring-white/10"
                  style={{ backgroundColor: selectedProject.color }}
                />
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-orbitron font-bold text-white">
                      {selectedProject.name}
                    </h2>

                    {/* Status Pill Dropdown */}
                    <div className="relative group">
                      <select
                        value={selectedProject.status || "In Progress"}
                        onChange={(e) =>
                          handleStatusChange(selectedProject.id, e.target.value as ProjectStatus)
                        }
                        className="bg-black/80 border border-white/20 text-xs text-red-400 font-mono font-bold px-3 py-1 rounded-xl focus:outline-none focus:border-red-500 cursor-pointer"
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Approved">Approved</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400 bg-black/60 px-2.5 py-1 rounded-xl border border-white/10">
                      {getProjectAssets(selectedProject.id).length} Generated Assets
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mt-2 max-w-2xl font-sans">
                    {selectedProject.description}
                  </p>

                  <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400 mt-2.5 pt-2 border-t border-white/5 flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-slate-500">Created at:</span>{" "}
                      <span className="text-slate-200">{formatDate(selectedProject.createdAt)}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-slate-500">Last modified:</span>{" "}
                      <span className="text-slate-200">{formatDate(selectedProject.lastModified || selectedProject.updatedAt || selectedProject.createdAt)}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Collaborators Badge & Sharing Bar */}
              <div className="flex items-center gap-3 flex-wrap shrink-0">
                <CollaboratorsBadge
                  collaborators={selectedProject.collaborators || []}
                  onInviteClick={() => setIsInviteOpen(true)}
                  onSimulateActivity={handleSimulateTeamUpdate}
                  size="md"
                />

                <button
                  onClick={() => setIsInviteOpen(true)}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all"
                >
                  <UserPlus className="w-4 h-4" /> Share & Invite
                </button>

                <button
                  onClick={handleSimulateTeamUpdate}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-all text-xs font-mono"
                  title="Simulate Real-time Team Activity"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-1 font-mono text-xs">
              <button
                onClick={() => setActiveTab("assets")}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
                  activeTab === "assets"
                    ? "bg-red-600/20 text-red-400 border border-red-500/40 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <FolderKanban className="w-4 h-4" /> Project Assets (
                {getProjectAssets(selectedProject.id).length})
              </button>

              <button
                onClick={() => setActiveTab("team")}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
                  activeTab === "team"
                    ? "bg-red-600/20 text-red-400 border border-red-500/40 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Users className="w-4 h-4" /> Team Collaborators (
                {selectedProject.collaborators?.length || 1})
              </button>

              <button
                onClick={() => setActiveTab("activity")}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
                  activeTab === "activity"
                    ? "bg-red-600/20 text-red-400 border border-red-500/40 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Activity className="w-4 h-4" /> Real-time Feed (
                {selectedProject.activities?.length || 0})
              </button>
            </div>

            {/* TAB CONTENT 1: Generated Assets & Asset Commenting Engine */}
            {activeTab === "assets" && (
              <div className="space-y-4">
                {/* Asset Filter Bar */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
                  {["all", "image", "presentation", "pdf", "research", "chat", "study"].map(
                    (type) => (
                      <button
                        key={type}
                        onClick={() => setAssetFilter(type)}
                        className={`px-3 py-1.5 rounded-xl border uppercase tracking-wider transition-all ${
                          assetFilter === type
                            ? "bg-white/10 text-white border-white/30 font-bold"
                            : "bg-black/40 text-slate-400 border-white/5 hover:text-white"
                        }`}
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>

                {/* Assets Grid */}
                {(() => {
                  const allAssets = getProjectAssets(selectedProject.id);
                  const filteredAssets =
                    assetFilter === "all"
                      ? allAssets
                      : allAssets.filter((a) => a.type === assetFilter);

                  if (filteredAssets.length === 0) {
                    return (
                      <div className="p-12 text-center bg-black/40 border border-dashed border-white/10 rounded-2xl space-y-3">
                        <Sparkles className="w-8 h-8 text-slate-500 mx-auto" />
                        <h3 className="text-sm font-bold text-white">
                          No {assetFilter !== "all" ? assetFilter : ""} assets found in project
                        </h3>
                        <p className="text-xs text-slate-400 max-w-md mx-auto font-mono">
                          Generate images, slide decks, PDF reports, or chats while filtering this workspace project!
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredAssets.map((asset) => {
                        const assetComments = (selectedProject.comments || []).filter(
                          (c) => c.assetId === asset.id
                        );
                        const resolvedCount = assetComments.filter((c) => c.resolved).length;

                        return (
                          <div
                            key={asset.id}
                            onClick={() => {
                              setSelectedAssetForComment(asset);
                              setIsCommentDrawerOpen(true);
                            }}
                            className="bg-black/80 border border-white/10 hover:border-red-500/50 rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.01] space-y-3 group"
                          >
                            {'previewUrl' in asset && asset.previewUrl && (
                              <div className="h-36 rounded-xl overflow-hidden border border-white/10 relative">
                                <img
                                  src={(asset as any).previewUrl}
                                  alt={asset.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-2 left-2 text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-black/80 text-white border border-white/20">
                                  {asset.type}
                                </span>
                              </div>
                            )}

                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[10px] uppercase font-mono text-red-400 font-bold">
                                  {asset.type} Asset
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[11px] font-mono text-slate-300 bg-white/5 px-2 py-0.5 rounded-lg border border-white/10 flex items-center gap-1">
                                    <MessageSquare className="w-3 h-3 text-red-400" />
                                    {assetComments.length}
                                  </span>
                                </div>
                              </div>

                              <h3 className="font-bold text-sm text-white line-clamp-1 group-hover:text-red-400 transition-colors">
                                {asset.title}
                              </h3>

                              <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                                {asset.description}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                              <span>
                                {resolvedCount > 0
                                  ? `${resolvedCount} resolved`
                                  : "Click to review & comment"}
                              </span>
                              <ChevronRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* TAB CONTENT 2: Team Collaborators & Roles */}
            {activeTab === "team" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
                    <Users className="w-4 h-4 text-red-400" /> Project Members & Role Access
                  </h3>
                  <button
                    onClick={() => setIsInviteOpen(true)}
                    className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs flex items-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Invite Member
                  </button>
                </div>

                <div className="bg-black/60 border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/5">
                  {(selectedProject.collaborators || []).map((col) => (
                    <div
                      key={col.id}
                      className="p-4 flex items-center justify-between gap-4 hover:bg-white/5 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={col.avatar}
                            alt={col.name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-red-500/30"
                          />
                          <span
                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-black ${
                              col.status === "Online"
                                ? "bg-emerald-500"
                                : col.status === "Viewing Asset"
                                ? "bg-purple-500"
                                : "bg-slate-500"
                            }`}
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">{col.name}</span>
                            <span className="text-[10px] font-mono text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-500/30">
                              {col.role}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 font-mono">{col.email}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-slate-400 text-[11px]">
                          Status: <span className="text-emerald-400">{col.status}</span>
                        </span>
                        <span className="text-slate-500 text-[10px] hidden sm:inline">
                          Active: {col.lastActive}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: Real-Time Project Activity Feed */}
            {activeTab === "activity" && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
                  <Activity className="w-4 h-4 text-red-400" /> Real-time Project Activity Stream
                </h3>

                <div className="space-y-3">
                  {(selectedProject.activities || []).map((act) => (
                    <div
                      key={act.id}
                      className="p-3.5 bg-black/60 border border-white/10 rounded-2xl flex items-center gap-3.5"
                    >
                      <img
                        src={act.user.avatar}
                        alt={act.user.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />

                      <div className="flex-1 text-xs text-slate-300">
                        <span className="font-bold text-white">{act.user.name}</span>{" "}
                        <span className="text-slate-300">{act.action}</span>
                      </div>

                      <span className="text-[10px] font-mono text-slate-500 shrink-0">
                        {act.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Workspace Projects Overview Grid */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Project Form */}
          <div className="aqenix-glass-card border-red-500/30 rounded-3xl p-6 space-y-4 h-fit">
            <h2 className="text-sm font-bold text-white flex items-center gap-2 font-orbitron">
              <FolderPlus className="w-4 h-4 text-red-400" />
              <span>Create Workspace Project</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                  Project Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 'Lunar Payload Initiative 2026'"
                  className="w-full bg-black/80 text-xs text-white rounded-xl px-3 py-2 border border-white/10 focus:outline-none focus:border-red-500 mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                  Description & Goals
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Purpose, target team members, and deliverables..."
                  className="w-full h-24 bg-black/80 text-white text-xs placeholder-slate-500 rounded-xl p-3 border border-white/10 focus:outline-none focus:border-red-500 resize-none mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                  Project Color Accent
                </label>
                <div className="flex gap-2 mt-1">
                  {["#ef4444", "#6366f1", "#a855f7", "#ec4899", "#10b981"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`w-7 h-7 rounded-full transition-transform ${
                        color === c ? "scale-125 ring-2 ring-white" : "opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={handleCreateProject}
                disabled={!name.trim()}
                className="w-full py-2.5 bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white font-mono font-bold text-xs rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.3)] disabled:opacity-50 transition-all mt-2"
              >
                Create Project Container
              </button>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-white font-mono">
              All Workspace Projects ({projects.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => {
                const isActive = activeProjectId === p.id;
                const projectAssetsCount = getProjectAssets(p.id).length;
                const collabCount = p.collaborators?.length || 1;
                const createdStr = formatDate(p.createdAt);
                const modifiedStr = formatDate(p.lastModified || p.updatedAt || p.createdAt);

                return (
                  <div
                    key={p.id}
                    onClick={() => onSelectProject(p.id)}
                    className={`p-5 rounded-3xl border text-left cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between ${
                      isActive
                        ? "bg-red-600/20 border-red-500 ring-2 ring-red-500/40 text-white"
                        : "bg-slate-900/80 border-white/10 text-slate-300 hover:border-red-500/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                          <h3 className="font-bold text-sm text-white line-clamp-1">{p.name}</h3>
                        </div>
                        <span className="text-[10px] font-mono text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-500/30 shrink-0">
                          {p.status || "In Progress"}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">{p.description}</p>

                      {/* Timestamps: Created at & Last modified */}
                      <div className="mt-3.5 grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 bg-black/50 p-2.5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-1.5 truncate">
                          <Calendar className="w-3 h-3 text-cyan-400 shrink-0" />
                          <span className="truncate">
                            <span className="text-slate-500">Created:</span> {createdStr}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Clock className="w-3 h-3 text-amber-400 shrink-0" />
                          <span className="truncate">
                            <span className="text-slate-500">Modified:</span> {modifiedStr}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Users className="w-3.5 h-3.5 text-red-400" /> {collabCount} Members
                      </span>
                      <span className="text-red-400 font-semibold flex items-center gap-1">
                        {projectAssetsCount} Assets →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Invite Collaborator Modal */}
      {selectedProject && (
        <InviteModal
          isOpen={isInviteOpen}
          onClose={() => setIsInviteOpen(false)}
          project={selectedProject}
          onInviteCollaborator={handleInviteCollaborator}
        />
      )}

      {/* Individual Asset Comment & Review Drawer */}
      {selectedAssetForComment && selectedProject && (
        <AssetCommentDrawer
          isOpen={isCommentDrawerOpen}
          onClose={() => setIsCommentDrawerOpen(false)}
          asset={selectedAssetForComment}
          comments={selectedProject.comments || []}
          collaborators={selectedProject.collaborators || []}
          currentUser={{
            name: db.user.name,
            avatar: db.user.avatar,
            email: db.user.email,
            role: "Owner"
          }}
          onAddComment={handleAddComment}
          onAddReply={handleAddReply}
          onToggleResolve={handleToggleResolve}
          onAddReaction={handleAddReaction}
        />
      )}
    </div>
  );
};
