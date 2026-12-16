import { mkdirSync, writeFileSync } from "node:fs";

const entry = `THE ONE-CELL PIVOT — Google Sheets

Paste in D1 (keep cells below/right empty — it spills):
=QUERY(A2:B,"SELECT A,SUM(B) WHERE A<>'' GROUP BY A ORDER BY SUM(B) DESC LABEL A 'Rep',SUM(B) 'Total'",0)

Input A:B        Result:
Ana | 120        Rep | Total
Ben | 80         Cia | 200
Ana | 50         Ana | 170
Ben | 20         Ben | 100
Cia | 200

When: sales/expenses by person or category. Duplicates merge, totals rank biggest-first, open range A2:B swallows new rows — no pivot to rebuild, no page of SUMIFs to maintain monthly.

Error checklist:
• #REF! = spill blocked; clear cells under/right of D1.
• Total 0 / row missing = amounts stored as text; format B as numbers.
• Blank-name rows silently dropped by WHERE A<>'' — fill or delete them.
• Header counted as data = start at A2, not A1 (final 0 = no header).
• #VALUE! = letters inside quotes must match your range.
• Semicolon locale: swap commas outside quotes for ; only.
`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("entry.txt", entry, "utf8");
}
console.log(entry);
console.log("chars:", [...entry].length);
