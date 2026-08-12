export interface DatasetAnalysisResult {
  rowCount: number;
  columnCount: number;
  columns: {
    name: string;
    type: "numeric" | "string" | "boolean" | "date";
    nullCount: number;
    nullPercentage: number;
    stats?: {
      mean?: number;
      min?: number;
      max?: number;
      median?: number;
    };
  }[];
  chartData: { label: string; [key: string]: any }[];
  summary: string;
  insights: string[];
}

/**
 * Parses CSV/JSON text and computes real data metrics, missing values, statistics, and chart objects
 */
export function analyzeUploadedDataset(rawContent: string): DatasetAnalysisResult {
  const lines = rawContent.trim().split("\n").filter((l) => l.trim().length > 0);
  if (lines.length === 0) {
    throw new Error("Uploaded dataset file is empty");
  }

  // Detect CSV headers or JSON
  let rows: Record<string, any>[] = [];

  if (rawContent.trim().startsWith("[") || rawContent.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(rawContent);
      rows = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      // Fallback to CSV parsing
    }
  }

  if (rows.length === 0) {
    const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
      const row: Record<string, any> = {};
      headers.forEach((h, idx) => {
        row[h] = values[idx] !== undefined ? values[idx] : null;
      });
      rows.push(row);
    }
  }

  const rowCount = rows.length;
  const colNames = Object.keys(rows[0] || {});
  const columnCount = colNames.length;

  const columnsAnalysis = colNames.map((col) => {
    let nullCount = 0;
    const values: any[] = [];

    rows.forEach((r) => {
      const val = r[col];
      if (val === null || val === undefined || val === "" || val === "NaN" || val === "N/A") {
        nullCount++;
      } else {
        values.push(val);
      }
    });

    const isNumeric = values.length > 0 && values.every((v) => !isNaN(Number(v)));
    let stats: any = undefined;

    if (isNumeric) {
      const nums = values.map((v) => Number(v)).sort((a, b) => a - b);
      const sum = nums.reduce((acc, curr) => acc + curr, 0);
      const mean = Number((sum / nums.length).toFixed(2));
      const min = nums[0];
      const max = nums[nums.length - 1];
      const median = nums[Math.floor(nums.length / 2)];
      stats = { mean, min, max, median };
    }

    return {
      name: col,
      type: isNumeric ? ("numeric" as const) : ("string" as const),
      nullCount,
      nullPercentage: Number(((nullCount / rowCount) * 100).toFixed(1)),
      stats,
    };
  });

  // Prepare chart data for first categorical column + first 2 numeric columns
  const numericCols = columnsAnalysis.filter((c) => c.type === "numeric");
  const stringCols = columnsAnalysis.filter((c) => c.type === "string");

  const labelCol = stringCols[0]?.name || colNames[0];
  const chartData = rows.slice(0, 10).map((r) => {
    const obj: any = { label: String(r[labelCol] || "Row") };
    numericCols.forEach((nc) => {
      obj[nc.name] = !isNaN(Number(r[nc.name])) ? Number(r[nc.name]) : 0;
    });
    return obj;
  });

  const insights = [
    `Dataset contains ${rowCount} rows across ${columnCount} attributes.`,
    `Identified ${numericCols.length} numerical metrics and ${stringCols.length} categorical fields.`,
    columnsAnalysis.some((c) => c.nullCount > 0)
      ? `Data Quality Note: Missing values detected in ${columnsAnalysis.filter((c) => c.nullCount > 0).map((c) => c.name).join(", ")}.`
      : "High Data Integrity: No missing or null fields found across dataset.",
  ];

  return {
    rowCount,
    columnCount,
    columns: columnsAnalysis,
    chartData,
    summary: `Dataset analysis completed successfully for ${rowCount} rows and ${columnCount} variables.`,
    insights,
  };
}
