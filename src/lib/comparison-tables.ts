import tables from "@/data/comparison-tables.json";

export type ComparisonTable = {
  id: string;
  title: string;
  brand: "petrol-ofisi" | "texol";
  columns: string[];
  rows: Record<string, string>[];
};

export const comparisonTables = tables as ComparisonTable[];

export const comparisonTableCount = comparisonTables.length;
export const comparisonRowCount = comparisonTables.reduce((n, t) => n + t.rows.length, 0);
