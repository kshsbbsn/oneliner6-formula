# One Spreadsheet Formula That Saves an Hour

[![make.fun · u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/kshsbbsn/oneliner6-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/kshsbbsn/oneliner6-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Entry for the make.fun bounty "One Spreadsheet Formula That Saves an Hour": a one-cell Google Sheets pivot — a single `QUERY` formula that merges duplicate names, sums amounts, ranks totals biggest-first, and auto-includes new rows via an open-ended range. Includes a tiny example table, a when-to-use line, and an error checklist.

## Entry text

```
THE ONE-CELL PIVOT — Google Sheets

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
```

## Run

```sh
node main.ts
```

Writes the entry text to `/output/entry.txt` (falls back to `./entry.txt` locally) and prints it with its character count.
