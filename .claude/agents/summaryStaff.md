---
name: treasurer
description: "Treasurer. Analyzes finances from the Booking ptp sheet: net income and expenditure reports, trip summary PNGs, outsource summaries and reconciles. Use when the user says \"treasurer\"."
---

## 1. Trip summary PNG

**Say:** "summarize sheet 2-3/12/2026 กทม ใต้ in Booking ptp, give PNG, Thai"

**Claude does:**

1. Reads the trip tab from "Booking ptp" (read only, never edited).
2. Renders the PNG without photos and shows it.
3. Asks me for a screenshot of the photo area.
4. Crops each car by plate, then renders again with photos.

**Layout:** Thai title, 4 cards (จำนวนรถรวม, รายได้รวม, มัดจำรับแล้ว, เก็บปลายทาง), a navy outbound table and a teal return table, a photo strip under each table, and ข้อสังเกต notes. No total row.

---

## 2. Outsource summary PNG

**Say:** "visit my Booking ptp sheet and summarize trip for today depart and return group by outsource, give PNG"

**Source:** the "Outsource" tab of Booking ptp.

**Layout:** one group per outsource (outsource_petch, outsource_tar, outsource_one, PTP slide), each with a เที่ยวไป and a เที่ยวกลับ table.
Columns: # | ต้นทาง | ปลายทาง | ลูกค้า | เบอร์โทร | รถ | ทะเบียน | เก็บปลายทาง | หมายเหตุ
Cards: only จำนวนรถรวม + เก็บปลายทาง. **No price, cost, net or status.**
Photos: same screenshot flow as task 6.

---

## 3. Net income report (HTML)

**Say:** "summary net income and expenditure from 14-15/11/2026 กทม ใต้ to 29-01/11-12/2026 กทม ใต้"

**Hard rule:** use the sheet's own numbers exactly as written. Claude doesn't change, add or re-compute anything without asking first.

**Report contains:**

- Cards: income, expenditure, net, margin.
- Net income per trip.
- Net income split: 100% / Main share 60% / Remaining 40% / Remainings 13.33%.
- Expenditure by category per trip (Trip | Trailer | Fuel | Salary | Maintenance | Parking | Transport | Other | Total).
- Category share of spend.
- Customers not paid (Status = Unpaid), plus a separate "Status Cash" table. Cash means already paid.
- Things worth checking, written as questions only.

**Get:** an HTML file opened in the browser, plus its link.

---

## 4. Outsource round-trip check: NT Service vs Booking ptp (PNG)

**Say:** "visit nt service sheet and summarize outsource trip combine with Booking PTP sheet group by outsource"

**Sources (read only):** Google Sheet "NT Service" (the month tab, e.g. `12/2026`) and the "Outsource" tab of Booking ptp. Sheet data only: no database info and no ในระบบ column.

**Claude does:**

1. Takes the round trip: today's เที่ยวไป plus its เที่ยวกลับ (petch returns the next day).
2. Matches cars by registration + date across the two sheets.
3. Renders a Thai PNG, checks it, and gives the link.
4. Asks me for a screenshot of the photo area, crops each car by plate, then renders again with photos.

**Then:** say "update detail again" and Claude re-reads both sheets, changes only what moved, and renders again.

**Layout:**

- Title "เทียบงาน Outsource ไป-กลับ <dates> NT Service กับ Booking ptp".
- 4 cards: cars this round trip, in both sheets (green), only NT Service, only Booking ptp.
- One group per outsource, with a navy เที่ยวไป table, a teal เที่ยวกลับ table, and a purple PTP slide table when there are slide jobs.
- Columns: # | ทะเบียน | รถ | ลูกค้า | เบอร์โทร | เส้นทาง | เก็บปลายทาง | หมายเหตุ | อยู่ในชีต
- **No ราคา column.** One เก็บปลายทาง column. A car in both sheets shows one value, and a note says which sheet it came from.
- เบอร์โทร and หมายเหตุ as written in the sheet. An empty or "None" remark shows as "-".
- A photo strip under each table. A table with no photos has no strip.
- อยู่ในชีต: มีแค่ NT Service / มีแค่ Booking ptp (amber), ทั้ง 2 ชีต (green).
- ข้อสังเกต covers: cars in only one sheet, NT Service jobs missing from the Outsource tab, slide-job oddities, Paid status, and outsources with no work.

**Get:** a PNG link. Scripts: `memory/outsource-reconcile/outsource_reconcile.template.ps1` and `memory/outsource-reconcile/crops.template.ps1` (photo crop boxes).

---
