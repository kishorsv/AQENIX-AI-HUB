import React from "react";
import { CheckCircle2, Clock, AlertCircle, Loader2, ArrowRight, ArrowDown } from "lucide-react";

export interface VisualizerTask {
  id: string;
  title: string;
  type: string;
  status: "pending" | "queued" | "running" | "completed" | "failed";
  dependencies: string[];
  durationMs?: number;
}

export interface VisualizerLevel {
  levelNumber: number;
  taskIds: string[];
}

interface WorkflowVisualizerProps {
  tasks: VisualizerTask[];
  levels?: VisualizerLevel[] | string[][];
  totalTimeMs?: number;
}

export const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({
  tasks,
  levels,
  totalTimeMs,
}) => {
  if (!tasks || tasks.length === 0) return null;

  // Normalize levels array
  const formattedLevels: string[][] = levels
    ? Array.isArray(levels[0])
      ? (levels as string[][])
      : (levels as VisualizerLevel[]).map((l) => l.taskIds)
    : [tasks.map((t) => t.id)];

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
    <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5 shadow-2xl backdrop-blur-md my-4">
      {/* Visualizer Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-widest font-mono">
            Orchestration Workflow DAG Graph
          </h4>
        </div>

        {totalTimeMs !== undefined && (
          <span className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
            Batch Exec Time: <strong className="text-red-400">{totalTimeMs}ms</strong>
          </span>
        )}
      </div>

      {/* Level Columns Flow */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 overflow-x-auto pb-2">
        {formattedLevels.map((levelTaskIds, levelIdx) => (
          <React.Fragment key={levelIdx}>
            {/* Level Column Group */}
            <div className="flex-1 w-full min-w-[220px] bg-slate-900/50 border border-slate-800/80 rounded-xl p-3.5 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  Level {levelIdx + 1}
                  {levelIdx === 0 && " (Parallel Dispatch)"}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {levelTaskIds.length} Task(s)
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {levelTaskIds.map((taskId) => {
                  const task = tasks.find((t) => t.id === taskId);
                  if (!task) return null;

                  return (
                    <div
                      key={task.id}
                      className={`relative bg-slate-900/90 border ${
                        task.status === "running"
                          ? "border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                          : task.status === "completed"
                          ? "border-emerald-500/40"
                          : task.status === "failed"
                          ? "border-red-500/40"
                          : "border-slate-800"
                      } rounded-xl p-3 flex flex-col gap-2 transition-all`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-slate-400 font-semibold">
                          #{task.id}
                        </span>
                        {getStatusBadge(task.status)}
                      </div>

                      <div className="text-xs font-medium text-slate-200 line-clamp-2">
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

                      {/* Dependency Connections Indicator */}
                      {task.dependencies && task.dependencies.length > 0 && (
                        <div className="mt-1 text-[9px] text-slate-500 font-mono bg-slate-950/60 px-1.5 py-0.5 rounded border border-slate-800/80">
                          Depends on: {task.dependencies.join(", ")}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Level Divider Link Arrow */}
            {levelIdx < formattedLevels.length - 1 && (
              <div className="flex md:flex-col items-center justify-center text-red-500/60 py-2">
                <ArrowRight className="w-5 h-5 hidden md:block animate-pulse" />
                <ArrowDown className="w-5 h-5 md:hidden animate-pulse" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
