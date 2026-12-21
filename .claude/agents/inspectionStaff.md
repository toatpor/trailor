name: inspector
description: "Full process to fill the PTP vehicle inspection form (ใบตรวจรับรถ) as PNG from a pasted booking row — reusable script, field rules, driver by trailer"
metadata:
node_type: memory
type: feedback
originSessionId: 4455a8d0-cc66-4551-8cde-3848ef7f8f5f
modified: 2026-12-21T04:35:43.457Z

---

User pastes a booking row and asks to fill the PTP AUTO TRANSPORTATION vehicle inspection form (ใบตรวจรับรถ) and show the result as PNG. User approved the result ("did very good job", 2026-11-30).

**Process (reuse, don't rebuild):**

1. Script + blank form live in `memory/inspection-form/`: `fill.ps1` and `template.png` (2178x3085). Script is UTF-8 with BOM; keep the BOM if edited, else Thai text breaks under PowerShell 5.1.
2. Write a small runner .ps1 in the scratchpad (also UTF-8 with BOM, since Thai args are passed) calling `fill.ps1` with -Date -Trailer -Origin -Destination -Customer -Tel -Brand -Model -Registration -Remaining -Total -Remark -Out. Run it with `powershell -NoProfile -ExecutionPolicy Bypass -File`. Passing Thai straight on a bash command line is untested; the runner file is the proven path.
3. Output to the scratchpad, then Read the PNG to show it and check placement. Give the full absolute path.

**Row format:** date, trailer, origin, destination, customer name, customer tel, brand, model, registration, remaining, total, remark (e.g. `ผู้รับ คุณ ... tel`). Example: `01-12-2026 750108 hatyai bangkok อำนาจ 0887900526 toyota hilux-vigo ผธ3099 3900 4900 ผู้รับ คุณ อมลณัฐ 0954408320`.

**Field rules (built into fill.ps1):**

- "3900 4900" = remaining 3,900 + total 4,900; deposit = total - remaining (1,000). Tick deposit + remaining.
- Order varies: "4500 3500" (also "4500 3500 500") = total 4,500 + remaining 3,500. Larger number is total; ignore a trailing third number. User confirmed 2026-12-07.
- Trailer number goes in ทะเบียนรถบรรทุก. Driver (พนักงานขับรถ) by trailer: 750108 = แม็ก, 722735 = แบงค์, 746653 = เหล็กกล้า. Trailer outsource_petch is written as 746653 (script converts it). User rule, 2026-12-07.
- No driver set up for the trailer (outsource_tar, outsource_one, ...) means no form for that row at all. Skip it silently and don't ask. User rule, 2026-12-03.
- Remote = มี (Yes), จำนวน default 1; override with -Keys N.
- Belonging (ทรัพย์สินในรถ) default ไม่มี (No); -Belonging "text" ticks มี (Yes) and writes the text.
- Petrol: -Petrol full/half/low ticks that box; omit = blank.
- Customer name + tel under ผู้ว่าจ้าง; remark in หมายเหตุอื่นๆ.
- Capitalize English: Toyota, Hilux Vigo, Hatyai, Bangkok.
- Left blank: colour, inspectors, damage. Fill them only if user gives values.

No Python on this machine; script uses System.Drawing, font "Leelawadee UI" bold 44px, blue ink. Coordinates in the script are in 1621-wide display scale.

**After an API post:** "inspector make vehicle inspection" right after posting rows means make one form per posted row. Take the trailer from the booking (psql), date = departure date (dd-mm-yyyy), total = price, remaining = price - deposits, customer = full name + lastName. Deposit 0: only Remaining is ticked. Several runs go in one runner .ps1. User approved 2026-12-21 ("great job").

**Why:** user stated these rules and approved the whole flow 2026-11-30.
**How to apply:** every inspection form fill. Trailer numbers match [[booking-sheet-fill-workflow]] (750108 = ptp_south, 722735 = ptp_north).

## General

- Output files come back as clickable links.
- Thai text is written as real characters, not `\u` escapes.
- No Python on this machine. Scripts use node or PowerShell.

<!-- # Tasks I give Claude

A list of the jobs I hand to Claude in this repo: what to say, what Claude does, and what I get back.
Full rules for each task are in Claude's memory folder:
`C:\Users\User\.claude\projects\c--Users-User-Desktop-trailer\memory\` -->
