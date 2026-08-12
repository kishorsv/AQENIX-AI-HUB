import vm from "vm";

export interface CodeExecutionResult {
  stdout: string[];
  stderr: string[];
  returnValue: any;
  executionTimeMs: number;
  memoryUsageMb: number;
  error?: string;
}

/**
 * Runs user code in a sandboxed Node.js VM context with timeout and memory monitoring
 */
export function executeCodeSandbox(code: string, timeoutMs: number = 2000): CodeExecutionResult {
  const stdout: string[] = [];
  const stderr: string[] = [];

  const sandbox = {
    console: {
      log: (...args: any[]) => stdout.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ")),
      error: (...args: any[]) => stderr.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ")),
      warn: (...args: any[]) => stdout.push("[WARN] " + args.map((a) => String(a)).join(" ")),
      info: (...args: any[]) => stdout.push("[INFO] " + args.map((a) => String(a)).join(" ")),
    },
    Math,
    Date,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Set,
    Map,
    RegExp,
    setTimeout: (fn: Function, ms: number) => {
      if (ms > 500) throw new Error("Sandbox Restriction: setTimeout limit is 500ms");
      return setTimeout(fn, ms);
    },
  };

  const context = vm.createContext(sandbox);

  // Strip type annotations or export keywords if present
  let executableCode = code
    .replace(/^import\s+.*;/gm, "// import omitted in sandbox")
    .replace(/^export\s+/gm, "");

  const startTime = performance.now();
  const memBefore = process.memoryUsage().heapUsed;

  try {
    const script = new vm.Script(executableCode, { filename: "sandbox.js" });
    const result = script.runInContext(context, { timeout: timeoutMs });

    const endTime = performance.now();
    const memAfter = process.memoryUsage().heapUsed;
    const memoryDiffMb = Math.max(0.1, Number(((memAfter - memBefore) / (1024 * 1024)).toFixed(2)));

    return {
      stdout,
      stderr,
      returnValue: result !== undefined ? String(result) : undefined,
      executionTimeMs: Number((endTime - startTime).toFixed(2)),
      memoryUsageMb: memoryDiffMb,
    };
  } catch (err: any) {
    const endTime = performance.now();
    return {
      stdout,
      stderr,
      returnValue: undefined,
      executionTimeMs: Number((endTime - startTime).toFixed(2)),
      memoryUsageMb: 0.1,
      error: err.message || "Execution error in code sandbox",
    };
  }
}
