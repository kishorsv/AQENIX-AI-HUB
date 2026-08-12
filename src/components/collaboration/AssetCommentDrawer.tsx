import React, { useState } from "react";
import {
  MessageSquare,
  X,
  Send,
  CheckCircle2,
  Smile,
  AtSign,
  CornerDownRight,
  FileText,
  Image as ImageIcon,
  Presentation,
  Code,
  BookOpen,
  Sparkles,
  User,
  Check
} from "lucide-react";
import { AssetComment, Collaborator, CommentReaction } from "../../types";

interface AssetCommentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  asset: {
    id: string;
    type: 'image' | 'presentation' | 'pdf' | 'chat' | 'research' | 'code' | 'study';
    title: string;
    previewUrl?: string;
    description?: string;
    details?: string[];
  };
  comments: AssetComment[];
  collaborators: Collaborator[];
  currentUser: { name: string; avatar: string; email: string; role: string };
  onAddComment: (assetId: string, text: string) => void;
  onAddReply: (commentId: string, text: string) => void;
  onToggleResolve: (commentId: string) => void;
  onAddReaction: (commentId: string, emoji: string) => void;
}

export const AssetCommentDrawer: React.FC<AssetCommentDrawerProps> = ({
  isOpen,
  onClose,
  asset,
  comments,
  collaborators,
  currentUser,
  onAddComment,
  onAddReply,
  onToggleResolve,
  onAddReaction,
}) => {
  const [newComment, setNewComment] = useState("");
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [showMentionDropdown, setShowMentionDropdown] = useState(false);

  if (!isOpen) return null;

  const assetComments = comments.filter((c) => c.assetId === asset.id);

  const handleSendComment = () => {
    if (!newComment.trim()) return;
    onAddComment(asset.id, newComment);
    setNewComment("");
  };

  const handleSendReply = (commentId: string) => {
    const text = replyInputs[commentId];
    if (!text || !text.trim()) return;
    onAddReply(commentId, text);
    setReplyInputs({ ...replyInputs, [commentId]: "" });
    setActiveReplyId(null);
  };

  const handleMentionInsert = (name: string) => {
    setNewComment((prev) => `${prev} @${name} `);
    setShowMentionDropdown(false);
  };

  const getAssetIcon = () => {
    switch (asset.type) {
      case "image":
        return <ImageIcon className="w-5 h-5 text-emerald-400" />;
      case "presentation":
        return <Presentation className="w-5 h-5 text-indigo-400" />;
      case "pdf":
        return <FileText className="w-5 h-5 text-red-400" />;
      case "chat":
        return <MessageSquare className="w-5 h-5 text-cyan-400" />;
      case "research":
        return <BookOpen className="w-5 h-5 text-purple-400" />;
      case "code":
        return <Code className="w-5 h-5 text-amber-400" />;
      default:
        return <FileText className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-950 border-l border-white/10 h-full flex flex-col shadow-[0_0_60px_rgba(239,68,68,0.2)]">
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10">
              {getAssetIcon()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                  {asset.type} Asset
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {assetComments.length} {assetComments.length === 1 ? 'Comment' : 'Comments'}
                </span>
              </div>
              <h3 className="font-orbitron font-bold text-base text-white line-clamp-1 mt-0.5">
                {asset.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container - Split View: Preview Top, Comments Bottom */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {/* Asset Preview Card */}
          <div className="bg-black/60 border border-white/10 rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              Asset Content Preview
            </h4>

            {asset.previewUrl && (
              <div className="relative rounded-xl overflow-hidden border border-white/10 max-h-56 bg-slate-900 flex items-center justify-center">
                <img
                  src={asset.previewUrl}
                  alt={asset.title}
                  className="w-full h-56 object-cover"
                />
              </div>
            )}

            {asset.description && (
              <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-900/80 p-3 rounded-xl border border-white/5">
                {asset.description}
              </p>
            )}

            {asset.details && asset.details.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {asset.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="text-xs text-slate-300 font-mono flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-white/5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Comments Thread Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h4 className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-red-400" /> Collaborator Feedback & Comments
              </h4>
              <span className="text-[11px] font-mono text-slate-400">
                {assetComments.filter(c => c.resolved).length} Resolved
              </span>
            </div>

            {assetComments.length === 0 ? (
              <div className="p-8 text-center bg-black/40 border border-dashed border-white/10 rounded-2xl space-y-2">
                <Sparkles className="w-6 h-6 text-slate-500 mx-auto" />
                <p className="text-xs text-slate-400">No comments on this asset yet.</p>
                <p className="text-[11px] text-slate-500 font-mono">
                  Be the first collaborator to leave feedback or ask a question!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {assetComments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      comment.resolved
                        ? "bg-slate-900/40 border-emerald-900/40 opacity-75"
                        : "bg-black/80 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {/* Comment Author Header */}
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={comment.author.avatar}
                          alt={comment.author.name}
                          className="w-7 h-7 rounded-full object-cover ring-1 ring-red-500/40"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-white">
                              {comment.author.name}
                            </span>
                            <span className="text-[10px] font-mono text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded border border-red-500/20">
                              {comment.author.role}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">
                            {comment.timestamp}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleResolve(comment.id)}
                        className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-all ${
                          comment.resolved
                            ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40"
                            : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {comment.resolved ? "Resolved" : "Mark Resolved"}
                      </button>
                    </div>

                    {/* Comment Body */}
                    <p className="text-xs text-slate-200 leading-relaxed pl-9 whitespace-pre-wrap font-sans">
                      {comment.text}
                    </p>

                    {/* Reactions Bar */}
                    <div className="pl-9 mt-3 flex items-center gap-2 flex-wrap">
                      {["👍", "🔥", "❤️", "💡"].map((emoji) => {
                        const reaction = comment.reactions?.find((r) => r.emoji === emoji);
                        const count = reaction ? reaction.count : 0;
                        const hasReacted = reaction?.users.includes(currentUser.name);

                        return (
                          <button
                            key={emoji}
                            onClick={() => onAddReaction(comment.id, emoji)}
                            className={`text-[11px] px-2 py-0.5 rounded-lg border flex items-center gap-1 font-mono transition-all ${
                              hasReacted
                                ? "bg-red-600/20 border-red-500 text-red-300"
                                : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                            }`}
                          >
                            <span>{emoji}</span>
                            {count > 0 && <span>{count}</span>}
                          </button>
                        );
                      })}

                      <button
                        onClick={() =>
                          setActiveReplyId(activeReplyId === comment.id ? null : comment.id)
                        }
                        className="text-[11px] text-red-400 hover:text-red-300 font-mono ml-auto flex items-center gap-1"
                      >
                        <CornerDownRight className="w-3 h-3" /> Reply
                      </button>
                    </div>

                    {/* Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="ml-9 mt-3 pt-3 border-t border-white/5 space-y-2.5">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex gap-2.5 bg-white/5 p-2.5 rounded-xl border border-white/5">
                            <img
                              src={reply.author.avatar}
                              alt={reply.author.name}
                              className="w-5 h-5 rounded-full object-cover shrink-0"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] font-bold text-white">
                                  {reply.author.name}
                                </span>
                                <span className="text-[9px] font-mono text-slate-500">
                                  {reply.timestamp}
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 mt-0.5 font-sans">
                                {reply.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Active Reply Input Box */}
                    {activeReplyId === comment.id && (
                      <div className="ml-9 mt-3 flex items-center gap-2">
                        <input
                          type="text"
                          placeholder={`Reply to ${comment.author.name}...`}
                          value={replyInputs[comment.id] || ""}
                          onChange={(e) =>
                            setReplyInputs({ ...replyInputs, [comment.id]: e.target.value })
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendReply(comment.id);
                          }}
                          className="flex-1 bg-black border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                        />
                        <button
                          onClick={() => handleSendReply(comment.id)}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono font-bold"
                        >
                          Send
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer - New Comment Input */}
        <div className="p-4 border-t border-white/10 bg-black/90 space-y-2 relative">
          {/* Mention Popup Dropdown */}
          {showMentionDropdown && (
            <div className="absolute bottom-full left-4 mb-2 bg-slate-900 border border-white/10 rounded-2xl p-2 w-64 shadow-2xl space-y-1 z-20">
              <span className="text-[10px] font-mono text-slate-400 px-2 block">
                Mention Team Member
              </span>
              {collaborators.map((col) => (
                <button
                  key={col.id}
                  onClick={() => handleMentionInsert(col.name)}
                  className="w-full flex items-center gap-2.5 p-1.5 hover:bg-white/10 rounded-xl text-left text-xs text-white"
                >
                  <img src={col.avatar} alt={col.name} className="w-5 h-5 rounded-full" />
                  <div>
                    <div className="font-bold">{col.name}</div>
                    <div className="text-[9px] text-slate-400 font-mono">{col.email}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMentionDropdown(!showMentionDropdown)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-red-400 transition-all border border-white/5"
              title="Tag collaborator (@)"
            >
              <AtSign className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder="Leave a comment or mention team member with @..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendComment();
              }}
              className="flex-1 bg-slate-900/90 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />

            <button
              onClick={handleSendComment}
              disabled={!newComment.trim()}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-black hover:from-red-500 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Comment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
