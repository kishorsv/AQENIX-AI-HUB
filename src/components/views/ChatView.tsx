import React, { useState, useEffect } from "react";
import { Conversation, ChatMessage } from "../../types";
import { recordRecentAccess } from "../../lib/recentFilesService";
import { recordSearchQuery } from "../../lib/searchHistoryService";
import {
  MessageSquare,
  Plus,
  Send,
  Search,
  Paperclip,
  Image as ImageIcon,
  Copy,
  RotateCcw,
  Trash2,
  Edit2,
  Download,
  Globe,
  Bot,
  User,
  Check,
  Sparkles,
  ChevronDown
} from "lucide-react";

interface ChatViewProps {
  conversations: Conversation[];
  activeProjectId?: string;
}

export const ChatView: React.FC<ChatViewProps> = ({ conversations: initialConvs, activeProjectId }) => {
  const [conversations, setConversations] = useState<Conversation[]>(initialConvs);
  const [activeConvId, setActiveConvId] = useState<string>(initialConvs[0]?.id || "");
  const [inputQuery, setInputQuery] = useState("");
  const [selectedModel, setSelectedModel] = useState("gemini-3.6-flash");
  const [useSearchGrounding, setUseSearchGrounding] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");

  const activeConv = conversations.find((c) => c.id === activeConvId);

  useEffect(() => {
    const handleOpenItem = (e: Event) => {
      const ev = e as CustomEvent<{ id: string; type?: string }>;
      if (ev.detail?.id) {
        const found = conversations.find((c) => c.id === ev.detail.id);
        if (found) {
          setActiveConvId(found.id);
        }
      }
    };

    const handleApplySearch = (e: Event) => {
      const ev = e as CustomEvent<{ query: string; section?: string }>;
      if (ev.detail?.query && (ev.detail.section === "chat" || !ev.detail.section)) {
        setInputQuery(ev.detail.query);
      }
    };

    window.addEventListener("aqenix-open-item", handleOpenItem);
    window.addEventListener("aqenix-apply-search-query", handleApplySearch);
    return () => {
      window.removeEventListener("aqenix-open-item", handleOpenItem);
      window.removeEventListener("aqenix-apply-search-query", handleApplySearch);
    };
  }, [conversations]);

  useEffect(() => {
    if (activeConv) {
      recordRecentAccess({
        id: activeConv.id,
        title: activeConv.title,
        type: "chat",
        section: "chat",
        subtitle: `AI Chat • ${activeConv.messages.length} messages`,
        projectId: activeConv.projectId,
      });
    }
  }, [activeConvId]);

  const handleNewChat = () => {
    const newId = `conv_${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: "New AI Chat",
      projectId: activeProjectId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      model: selectedModel,
      messages: [],
    };
    setConversations([newConv, ...conversations]);
    setActiveConvId(newId);
  };

  const handleSendMessage = async () => {
    if (!inputQuery.trim() || isSending) return;

    recordSearchQuery(inputQuery, "chat", "AI Chat");

    let targetConv = activeConv;
    if (!targetConv) {
      handleNewChat();
      return;
    }

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: inputQuery,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...targetConv.messages, userMsg];
    
    // Update local conv state
    setConversations((prev) =>
      prev.map((c) =>
        c.id === targetConv!.id
          ? { ...c, messages: updatedMessages, updatedAt: new Date().toISOString() }
          : c
      )
    );

    const textToSend = inputQuery;
    setInputQuery("");
    setIsSending(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: targetConv.id,
          messages: updatedMessages,
          model: selectedModel,
          useSearchGrounding,
        }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: "assistant",
        content: data.text || "No response generated.",
        timestamp: new Date().toISOString(),
        modelUsed: selectedModel,
        groundingSources: data.sources,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConv!.id
            ? {
                ...c,
                messages: [...updatedMessages, assistantMsg],
                title: c.messages.length === 0 ? textToSend.slice(0, 30) + "..." : c.title,
              }
            : c
        )
      );
    } catch (err) {
      console.error("Chat error:", err);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    setConversations(conversations.filter((c) => c.id !== id));
    if (activeConvId === id) {
      setActiveConvId(conversations.find((c) => c.id !== id)?.id || "");
    }
  };

  const handleRename = (id: string) => {
    if (newTitle.trim()) {
      setConversations(
        conversations.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
      );
    }
    setEditingTitleId(null);
  };

  const handleExport = () => {
    if (!activeConv) return;
    const exportText = activeConv.messages
      .map((m) => `[${m.role.toUpperCase()} - ${m.timestamp}]\n${m.content}\n\n`)
      .join("---\n");
    const blob = new Blob([exportText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeConv.title.replace(/\s+/g, "_")}.txt`;
    a.click();
  };

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-slate-950 overflow-hidden">
      {/* Conversations Sidebar */}
      <div className="w-80 bg-slate-900/80 border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-800 space-y-3">
          <button
            onClick={handleNewChat}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Conversation</span>
          </button>

          {/* Search Conversations */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search chats..."
              className="w-full bg-slate-950 text-xs text-slate-200 placeholder-slate-500 pl-8 pr-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredConversations.map((c) => (
            <div
              key={c.id}
              onClick={() => setActiveConvId(c.id)}
              className={`w-full p-3 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between group ${
                activeConvId === c.id
                  ? "bg-indigo-600/20 border border-indigo-500/40 text-slate-100"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2.5 truncate flex-1 pr-2">
                <MessageSquare className="w-4 h-4 text-indigo-400 shrink-0" />
                {editingTitleId === c.id ? (
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onBlur={() => handleRename(c.id)}
                    onKeyDown={(e) => e.key === "Enter" && handleRename(c.id)}
                    className="bg-slate-950 text-xs text-slate-100 px-1.5 py-0.5 rounded border border-indigo-500 focus:outline-none w-full"
                    autoFocus
                  />
                ) : (
                  <span className="text-xs font-medium truncate">{c.title}</span>
                )}
              </div>

              <div className="hidden group-hover:flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingTitleId(c.id);
                    setNewTitle(c.title);
                  }}
                  className="p-1 hover:text-indigo-400"
                  title="Rename"
                >
                  <Edit2 className="w-3 h-3" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(c.id);
                  }}
                  className="p-1 hover:text-rose-400"
                  title="Delete"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Content */}
      <div className="flex-1 flex flex-col h-full bg-slate-950 relative">
        {/* Chat Toolbar Header */}
        <div className="h-14 border-b border-slate-800/80 px-6 flex items-center justify-between bg-slate-900/40">
          <div className="flex items-center gap-3">
            <span className="font-bold text-sm text-slate-100">
              {activeConv?.title || "AI Chat"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Model Selector */}
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-slate-900 text-xs text-slate-200 border border-slate-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 font-mono"
            >
              <option value="gemini-3.6-flash">Gemini 3.6 Flash (General)</option>
              <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Reasoning & Code)</option>
              <option value="gemini-3.1-flash-lite">Gemini 3.1 Flash Lite (Fast)</option>
            </select>

            {/* Search Grounding Toggle */}
            <button
              onClick={() => setUseSearchGrounding(!useSearchGrounding)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-all ${
                useSearchGrounding
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Search Grounding</span>
            </button>

            {/* Export Chat */}
            <button
              onClick={handleExport}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"
              title="Export Conversation"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeConv?.messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-4 max-w-4xl ${
                m.role === "user" ? "ml-auto justify-end" : "justify-start"
              }`}
            >
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`rounded-2xl p-4 text-xs sm:text-sm leading-relaxed max-w-2xl relative group ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white rounded-tr-none"
                    : "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.content}</div>

                {/* Grounding Citations */}
                {m.groundingSources && m.groundingSources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80 text-[11px]">
                    <span className="font-semibold text-emerald-400 flex items-center gap-1 mb-1">
                      <Globe className="w-3 h-3" /> Grounded Web Sources
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {m.groundingSources.map((s, idx) => (
                        <a
                          key={idx}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-indigo-400 hover:underline truncate max-w-xs"
                        >
                          {s.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message Actions */}
                <div className="mt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleCopy(m.content, m.id)}
                    className="p-1 hover:text-indigo-400 text-slate-400"
                    title="Copy Text"
                  >
                    {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
              </div>

              {m.role === "user" && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isSending && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="bg-slate-900/90 border border-slate-800 text-slate-400 rounded-2xl p-4 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
                <span>AQENIX AI is generating response...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60">
          <div className="max-w-4xl mx-auto flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-2xl p-2 focus-within:border-indigo-500">
            <button
              className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask anything... (supports search grounding & code generation)"
              className="flex-1 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none px-2"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputQuery.trim() || isSending}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-all shadow-md shadow-indigo-600/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
