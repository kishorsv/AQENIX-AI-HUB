import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  ArrowRight,
  ArrowDown,
  Terminal,
  ChevronRight,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  Search,
  Filter,
  Layers,
  Sparkles,
  ExternalLink,
  Code,
  FileText,
  Image as ImageIcon,
  Layout,
  Database,
  X,
} from "lucide-react";

export interface VisualizerTask {
  id: string;
  title: string;
  type: string;
  status: "pending" | "queued" | "running" | "completed" | "failed";
  dependencies: string[];
  durationMs?: number;
  prompt?: string;
  output?: any;
  error?: string;
}

export interface VisualizerLevel {
  levelNumber: number;
  taskIds: string[];
}

export interface VisualizerLog {
  timestamp: string;
  level?: number;
  message: string;
  taskId?: string;
  type?: "info" | "success" | "warn" | "error";
}

interface WorkflowVisualizerProps {
  tasks: VisualizerTask[];
  levels?: VisualizerLevel[] | string[][];
  totalTimeMs?: number;
  logs?: VisualizerLog[];
  selectedTaskId?: string;
  onSelectTask?: (taskId: string) => void;
}

export const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({
  tasks,
  levels,
  totalTimeMs,
  logs = [],
  selectedTaskId: externalSelectedTaskId,
  onSelectTask,
}) => {
  if (!tasks || tasks.length === 0) return null;

  // Internal state for selected task if not controlled externally
  const [internalSelectedTaskId, setInternalSelectedTaskId] = useState<string>(
    tasks[0]?.id || ""
  );
  const selectedTaskId = externalSelectedTaskId || internalSelectedTaskId;

  const [activeTab, setActiveTab] = useState<"node_logs" | "all_logs" | "output">("node_logs");
  const [searchFilter, setSearchFilter] = useState("");
  const [copiedText, setCopiedText] = useState(false);
  const [isSidePanelExpanded, setIsSidePanelExpanded] = useState(false);
  const logsEndRef = useRef<HTMLDivElement | null>(null);

  // Sync selected task when tasks change
  useEffect(() => {
    if (!tasks.some((t) => t.id === selectedTaskId)) {
      const runningOrFirst = tasks.find((t) => t.status === "running") || tasks[0];
      if (runningOrFirst) {
        setInternalSelectedTaskId(runningOrFirst.id);
        onSelectTask?.(runningOrFirst.id);
      }
    }
  }, [tasks, selectedTaskId, onSelectTask]);

  const handleTaskClick = (taskId: string) => {
    setInternalSelectedTaskId(taskId);
    onSelectTask?.(taskId);
  };

  const selectedTask = useMemo(() => {
    return tasks.find((t) => t.id === selectedTaskId) || tasks[0];
  }, [tasks, selectedTaskId]);

  // Normalize levels array
  const formattedLevels: string[][] = useMemo(() => {
    if (!levels) return [tasks.map((t) => t.id)];
    if (Array.isArray(levels[0])) return levels as string[][];
    return (levels as VisualizerLevel[]).map((l) => l.taskIds);
  }, [levels, tasks]);

  // Filter logs for selected node
  const nodeLogs = useMemo(() => {
    return logs.filter(
      (log) =>
        log.taskId === selectedTaskId ||
        (log.message && selectedTaskId && log.message.includes(`[${selectedTaskId}]`))
    );
  }, [logs, selectedTaskId]);

  // Display logs based on active tab and search query
  const displayedLogs = useMemo(() => {
    const sourceLogs = activeTab === "all_logs" ? logs : nodeLogs;
    if (!searchFilter.trim()) return sourceLogs;
    const q = searchFilter.toLowerCase();
    return sourceLogs.filter(
      (l) =>
        l.message.toLowerCase().includes(q) ||
        l.timestamp.toLowerCase().includes(q) ||
        (l.taskId && l.taskId.toLowerCase().includes(q))
    );
  }, [activeTab, logs, nodeLogs, searchFilter]);

  // Auto-scroll logs to bottom when updated
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayedLogs]);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const getStatusBadge = (status: VisualizerTask["status"]) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> COMPLETED
          </span>
        );
      case "running":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1 animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" /> RUNNING
          </span>
        );
      case "failed":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> FAILED
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1">
            <Clock className="w-3 h-3" /> QUEUED
          </span>
        );
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "research":
        return <FileText className="w-3.5 h-3.5" />;
      case "image":
        return <ImageIcon className="w-3.5 h-3.5" />;
      case "presentation":
        return <Layout className="w-3.5 h-3.5" />;
      case "code":
        return <Code className="w-3.5 h-3.5" />;
      case "data":
        return <Database className="w-3.5 h-3.5" />;
      default:
        return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  const getTaskIconColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "research":
        return "border-blue-500/50 bg-blue-500/10 text-blue-400";
      case "image":
        return "border-purple-500/50 bg-purple-500/10 text-purple-400";
      case "presentation":
        return "border-amber-500/50 bg-amber-500/10 text-amber-400";
      case "code":
        return "border-emerald-500/50 bg-emerald-500/10 text-emerald-400";
      case "text":
        return "border-red-500/50 bg-red-500/10 text-red-400";
      default:
        return "border-slate-500/50 bg-slate-500/10 text-slate-300";
    }
  };

  return (
    <div className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-5 shadow-2xl backdrop-blur-xl my-4 text-slate-200">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <h4 className="text-xs font-semibold text-slate-100 uppercase tracking-widest font-mono flex items-center gap-2">
            <Layers className="w-4 h-4 text-red-400" />
            Task Orchestration DAG & Execution Telemetry
          </h4>
        </div>

        <div className="flex items-center gap-2">
          {totalTimeMs !== undefined && totalTimeMs > 0 && (
            <span className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
              Total Duration: <strong className="text-red-400">{totalTimeMs}ms</strong>
            </span>
          )}
          <span className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
            Nodes: <strong className="text-slate-200">{tasks.length}</strong>
          </span>
        </div>
      </div>

      {/* Main Grid: DAG Graph on Left + Execution Logs Side Panel on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: DAG Flow Graph (occupies 7 or 8 columns on lg) */}
        <div className={`${isSidePanelExpanded ? "lg:col-span-6" : "lg:col-span-7 xl:col-span-8"} space-y-4`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Click any node to inspect real-time execution logs & outputs
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 overflow-x-auto pb-2">
            {formattedLevels.map((levelTaskIds, levelIdx) => (
              <React.Fragment key={levelIdx}>
                {/* Level Column Group */}
                <div className="flex-1 w-full min-w-[210px] bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 flex flex-col gap-2.5 shadow-inner">
                  <div className="flex items-center justify-between border-b border-slate-800/70 pb-2">
                    <span className="text-[10px] font-mono font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      Level {levelIdx + 1}
                      {levelIdx === 0 && <span className="text-slate-500 font-normal">(Parallel)</span>}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                      {levelTaskIds.length} Task(s)
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {levelTaskIds.map((taskId) => {
                      const task = tasks.find((t) => t.id === taskId);
                      if (!task) return null;
                      const isSelected = selectedTaskId === task.id;

                      return (
                        <button
                          key={task.id}
                          onClick={() => handleTaskClick(task.id)}
                          type="button"
                          className={`relative text-left w-full bg-slate-900/90 border transition-all duration-200 rounded-xl p-3 flex flex-col gap-2 cursor-pointer ${
                            isSelected
                              ? "border-red-500 ring-2 ring-red-500/30 bg-slate-900 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
                              : task.status === "running"
                              ? "border-amber-500/70 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                              : task.status === "completed"
                              ? "border-emerald-500/40 hover:border-emerald-500/80"
                              : task.status === "failed"
                              ? "border-red-500/40 hover:border-red-500/80"
                              : "border-slate-800 hover:border-slate-700"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono text-slate-400 font-bold flex items-center gap-1">
                              {getTaskIcon(task.type)}
                              #{task.id}
                            </span>
                            {getStatusBadge(task.status)}
                          </div>

                          <div className="text-xs font-semibold text-slate-100 line-clamp-2">
                            {task.title}
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px]">
                            <span
                              className={`px-1.5 py-0.5 rounded border uppercase font-mono font-semibold text-[9px] ${getTaskIconColor(
                                task.type
                              )}`}
                            >
                              {task.type}
                            </span>

                            {task.durationMs !== undefined && (
                              <span className="text-slate-400 font-mono">
                                {task.durationMs}ms
                              </span>
                            )}
                          </div>

                          {/* Dependency Links Indicator */}
                          {task.dependencies && task.dependencies.length > 0 && (
                            <div className="text-[9px] text-slate-400 font-mono bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800/80 flex items-center justify-between">
                              <span className="text-slate-500">Prereq:</span>
                              <span className="text-red-400 font-semibold truncate max-w-[120px]">
                                {task.dependencies.join(", ")}
                              </span>
                            </div>
                          )}

                          {isSelected && (
                            <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 hidden lg:flex items-center">
                              <div className="w-3 h-3 bg-red-500 rotate-45 transform" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Level Divider Link Arrow */}
                {levelIdx < formattedLevels.length - 1 && (
                  <div className="flex md:flex-col items-center justify-center text-red-500/70 py-1">
                    <ArrowRight className="w-5 h-5 hidden md:block animate-pulse" />
                    <ArrowDown className="w-5 h-5 md:hidden animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Real-Time Node Execution Logs Side Panel */}
        <div
          className={`${
            isSidePanelExpanded ? "lg:col-span-6" : "lg:col-span-5 xl:col-span-4"
          } bg-slate-900/90 border border-slate-800/90 rounded-2xl flex flex-col overflow-hidden shadow-2xl transition-all duration-300`}
        >
          {/* Side Panel Header */}
          <div className="p-3.5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-4 h-4 text-red-400 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono font-bold text-slate-200 truncate">
                    {selectedTask ? `[#${selectedTask.id}] Node Inspector` : "Pipeline Execution Telemetry"}
                  </span>
                  {selectedTask && getStatusBadge(selectedTask.status)}
                </div>
                <div className="text-[10px] text-slate-400 truncate max-w-[200px]">
                  {selectedTask?.title || "Select a node"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsSidePanelExpanded(!isSidePanelExpanded)}
                title={isSidePanelExpanded ? "Collapse width" : "Expand width"}
                className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition"
              >
                {isSidePanelExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Node Meta Quick Bar */}
          {selectedTask && (
            <div className="px-3.5 py-2 border-b border-slate-800/70 bg-slate-950/40 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">TYPE:</span>
                <span className="text-slate-300 uppercase font-semibold">{selectedTask.type}</span>
              </div>

              {selectedTask.durationMs !== undefined && (
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{selectedTask.durationMs}ms</span>
                </div>
              )}

              {selectedTask.dependencies && selectedTask.dependencies.length > 0 && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-slate-500">PREREQ:</span>
                  {selectedTask.dependencies.map((depId) => (
                    <button
                      key={depId}
                      onClick={() => handleTaskClick(depId)}
                      className="px-1.5 py-0.2 bg-slate-800 hover:bg-red-950 hover:text-red-300 text-slate-300 rounded border border-slate-700 transition"
                    >
                      #{depId}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex items-center justify-between px-3 pt-2 border-b border-slate-800 bg-slate-950/20 text-xs">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab("node_logs")}
                className={`px-3 py-1.5 rounded-t-lg font-mono text-[11px] font-semibold transition ${
                  activeTab === "node_logs"
                    ? "bg-slate-900 text-red-400 border-t-2 border-red-500 border-x border-slate-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Node Logs ({nodeLogs.length})
              </button>
              <button
                onClick={() => setActiveTab("all_logs")}
                className={`px-3 py-1.5 rounded-t-lg font-mono text-[11px] font-semibold transition ${
                  activeTab === "all_logs"
                    ? "bg-slate-900 text-red-400 border-t-2 border-red-500 border-x border-slate-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                All Logs ({logs.length})
              </button>
              {selectedTask?.output && (
                <button
                  onClick={() => setActiveTab("output")}
                  className={`px-3 py-1.5 rounded-t-lg font-mono text-[11px] font-semibold transition ${
                    activeTab === "output"
                      ? "bg-slate-900 text-emerald-400 border-t-2 border-emerald-500 border-x border-slate-800"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Output Payload
                </button>
              )}
            </div>

            {/* Quick search input */}
            {activeTab !== "output" && (
              <div className="relative mb-1">
                <input
                  type="text"
                  placeholder="Filter logs..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="bg-slate-950 text-[10px] font-mono text-slate-200 placeholder-slate-500 border border-slate-800 rounded-md pl-6 pr-2 py-0.5 focus:outline-none focus:border-red-500/60 w-28 focus:w-36 transition-all"
                />
                <Search className="w-3 h-3 text-slate-500 absolute left-1.5 top-1/2 -translate-y-1/2" />
              </div>
            )}
          </div>

          {/* Tab Body */}
          <div className="p-3 bg-slate-950 font-mono text-xs max-h-[360px] min-h-[220px] overflow-y-auto space-y-1.5 select-text">
            {activeTab === "output" ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400 pb-1 border-b border-slate-800">
                  <span>Structured Task Result:</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        typeof selectedTask?.output === "string"
                          ? selectedTask.output
                          : JSON.stringify(selectedTask?.output, null, 2)
                      )
                    }
                    className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-white bg-slate-800 px-2 py-0.5 rounded transition"
                  >
                    {copiedText ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedText ? "Copied" : "Copy Output"}
                  </button>
                </div>

                {selectedTask?.output?.imageUrl ? (
                  <div className="space-y-2">
                    <img
                      src={selectedTask.output.imageUrl}
                      alt={selectedTask.title}
                      className="w-full rounded-lg border border-slate-800 object-cover max-h-48"
                    />
                    <div className="text-[10px] text-slate-400">Prompt: {selectedTask.prompt}</div>
                  </div>
                ) : (
                  <pre className="text-[11px] text-emerald-400 bg-black/70 p-2.5 rounded-lg border border-slate-800 overflow-x-auto whitespace-pre-wrap">
                    {typeof selectedTask?.output === "string"
                      ? selectedTask.output
                      : JSON.stringify(selectedTask?.output, null, 2)}
                  </pre>
                )}
              </div>
            ) : displayedLogs.length > 0 ? (
              displayedLogs.map((log, lIdx) => {
                const isSelectedNodeLog = log.taskId === selectedTaskId;
                return (
                  <div
                    key={lIdx}
                    className={`leading-relaxed text-[11px] flex items-start gap-2 p-1 rounded transition-colors ${
                      isSelectedNodeLog ? "bg-slate-900/60 text-slate-200" : "text-slate-400"
                    } ${
                      log.type === "error"
                        ? "text-red-400 bg-red-950/30 border-l-2 border-red-500"
                        : log.type === "success"
                        ? "text-emerald-400"
                        : log.type === "warn"
                        ? "text-amber-300"
                        : "text-slate-300"
                    }`}
                  >
                    <span className="text-slate-600 select-none text-[10px] shrink-0">
                      [{log.timestamp}]
                    </span>

                    {log.taskId && (
                      <span
                        className={`text-[9px] font-bold px-1 py-0.2 rounded border shrink-0 uppercase ${
                          log.taskId === selectedTaskId
                            ? "bg-red-500/20 text-red-300 border-red-500/40"
                            : "bg-slate-800 text-slate-400 border-slate-700"
                        }`}
                      >
                        #{log.taskId}
                      </span>
                    )}

                    <span className="flex-1 break-words">{log.message}</span>
                  </div>
                );
              })
            ) : (
              <div className="py-10 text-center text-slate-600 space-y-1">
                <Terminal className="w-6 h-6 mx-auto text-slate-700 mb-2" />
                <p className="text-[11px]">No specific execution logs recorded for this node yet.</p>
                <p className="text-[10px] text-slate-700">Logs will stream in real-time as tasks execute.</p>
              </div>
            )}
            <div ref={logsEndRef} />
          </div>

          {/* Panel Footer */}
          {selectedTask?.prompt && (
            <div className="p-2.5 border-t border-slate-800 bg-slate-950 text-[10px] text-slate-400 font-mono flex items-center justify-between gap-2">
              <span className="text-slate-500 truncate max-w-[240px]">
                <strong className="text-slate-400">Prompt:</strong> {selectedTask.prompt}
              </span>
              <button
                onClick={() => handleCopy(selectedTask.prompt || "")}
                className="text-slate-400 hover:text-slate-200 shrink-0 p-1 hover:bg-slate-800 rounded"
                title="Copy Prompt"
              >
                <Copy className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
