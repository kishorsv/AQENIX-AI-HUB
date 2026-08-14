import React, { useState } from "react";
import { WorkflowPipeline } from "../../types";
import { WorkflowVisualizer, VisualizerTask } from "../WorkflowVisualizer";
import {
  GitFork,
  Sparkles,
  Play,
  Plus,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Layers,
  Search,
  FileText,
  Presentation,
  Image as ImageIcon
} from "lucide-react";

interface WorkflowViewProps {
  workflows: WorkflowPipeline[];
}

export const WorkflowView: React.FC<WorkflowViewProps> = ({ workflows: initialWorkflows }) => {
  const [workflows, setWorkflows] = useState<WorkflowPipeline[]>(initialWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowPipeline | null>(initialWorkflows[0] || null);
  const [isRunning, setIsRunning] = useState(false);
  const [runLogs, setRunLogs] = useState<string[]>([]);
  const [tasks, setTasks] = useState<VisualizerTask[]>([]);
  const [levels, setLevels] = useState<string[][]>([]);
  const [totalTimeMs, setTotalTimeMs] = useState<number>(0);
  const [orchestrationLogs, setOrchestrationLogs] = useState<any[]>([]);

  const handleRunWorkflow = async () => {
    if (!selectedWorkflow || isRunning) return;

    setIsRunning(true);
    setRunLogs([`[${new Date().toISOString().split("T")[1].slice(0, 8)}] Pipeline triggered: ${selectedWorkflow.name}`]);

    try {
      setRunLogs((prev) => [
        ...prev,
        `[${new Date().toISOString().split("T")[1].slice(0, 8)}] Decomposing workflow tasks & building dependency graph...`,
      ]);

      const res = await fetch("/api/ai/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Execute workflow pipeline "${selectedWorkflow.name}": ${selectedWorkflow.description}`,
        }),
      });

      if (!res.ok) throw new Error("Workflow orchestration failed");
      const data = await res.json();

      if (data.decomposedTasks) {
        setTasks(data.decomposedTasks);
      }
      if (data.executionPlan?.levels) {
        setLevels(data.executionPlan.levels);
      }
      if (data.totalTimeMs) {
        setTotalTimeMs(data.totalTimeMs);
      }
      if (data.logs && Array.isArray(data.logs)) {
        setOrchestrationLogs(data.logs);
      }

      if (data.logs && Array.isArray(data.logs)) {
        data.logs.forEach((log: any) => {
          setRunLogs((prev) => [
            ...prev,
            `[${log.timestamp || "OK"}] ${log.message}`,
          ]);
        });
      } else {
        setRunLogs((prev) => [
          ...prev,
          `[OK] Pipeline completed ${data.decomposedTasks?.length || 3} tasks in ${data.totalTimeMs || 1200}ms`,
        ]);
      }
    } catch (err: any) {
      console.error("Workflow run error:", err);
      setRunLogs((prev) => [
        ...prev,
        `[ERROR] ${err.message || "Pipeline execution failed"}`,
      ]);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <GitFork className="w-6 h-6 text-indigo-400" />
            <span>Workflow Automation Engine</span>
          </h1>
          <p className="text-xs text-slate-400">
            Chain AI capabilities into automated pipelines (Prompt → Web Research → Content → Slides → PDF Export)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Workflows List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
            Active Pipelines
          </h3>
          <div className="space-y-2">
            {workflows.map((w) => (
              <div
                key={w.id}
                onClick={() => {
                  setSelectedWorkflow(w);
                  setRunLogs([]);
                }}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  selectedWorkflow?.id === w.id
                    ? "bg-indigo-600/20 border-indigo-500/50 text-slate-100"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"
                }`}
              >
                <div className="font-bold text-sm text-slate-200">{w.name}</div>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{w.description}</p>
                <div className="text-[10px] text-indigo-400 font-mono mt-2">
                  {w.nodes.length} Nodes in Pipeline
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Node Graph & Execution Canvas */}
        <div className="lg:col-span-2 space-y-6">
          {selectedWorkflow ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">{selectedWorkflow.name}</h2>
                  <p className="text-xs text-slate-400">{selectedWorkflow.description}</p>
                </div>

                <button
                  onClick={handleRunWorkflow}
                  disabled={isRunning}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50 transition-all"
                >
                  {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                  <span>{isRunning ? "Executing Pipeline..." : "Run Pipeline"}</span>
                </button>
              </div>

              {/* Node Sequence Visualizer */}
              <div className="space-y-3">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono">
                  Pipeline Node Architecture
                </span>
                <div className="flex flex-col gap-3">
                  {selectedWorkflow.nodes.map((node, idx) => (
                    <div
                      key={node.id}
                      className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800"
                    >
                      <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-xs text-slate-200">{node.name}</div>
                        <div className="text-[11px] text-slate-400">Type: {node.type}</div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Live DAG Workflow Orchestration Visualizer */}
              {tasks.length > 0 && (
                <WorkflowVisualizer
                  tasks={tasks}
                  levels={levels}
                  totalTimeMs={totalTimeMs}
                  logs={orchestrationLogs}
                />
              )}

              {/* Console Run Logs */}
              {runLogs.length > 0 && (
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-mono text-emerald-400 space-y-1">
                  <span className="font-bold block mb-2 text-slate-300">Execution Output Logs:</span>
                  {runLogs.map((log, lIdx) => (
                    <div key={lIdx}>{log}</div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
              Select a pipeline to inspect architecture and run execution.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
