---
name: sheetWorker
description: 'sheet worker take care add booking to booking to the moon and Booking ptp in case Trailor = PTP  Use when the user says sheet".'
---

## A. Add a booking

### Step 1: "Booking to the moon" (every booking)

**Sheet:** https://docs.google.com/spreadsheets/d/1luAgMxYJ_0epotRmle8YJmiHuGmrNuBpbGFdXEOg-LY
Tab `Sheet1`, table "Product_prioritization", columns A–E: Name, Trailor, Status, Date, Transit.

- Name: as the user gives it.
- Trailor: PTP, outsource_P, outsource_N or outsource_T. Ask unless the user already wrote it. Shorthands: `ptp` = PTP, `t` = outsource_T, `p` = outsource_P. If the user skips the question, leave it blank.
- Status: always `Pending`.
- Date: the date the user gives. The user types dd/mm/yyyy; the sheet shows m/d/yyyy. Write it as a date serial.
- Transit: always ask (Line, Face, Transit, NT). If skipped, leave blank.
- Before adding, check whether the same name already has a row. If so, ask whether it is a duplicate (e.g. a "To be Confirm" row may only need Status + Date filled in).
- Add the row in the first empty row after the last booking. Rows near the bottom hold the user's notes: leave them alone.

### Step 2: "Booking ptp" (ONLY when Trailor = PTP)

**Sheet:** https://docs.google.com/spreadsheets/d/1QEHnSUlFz0EzxlTYO_asl_NdSQDu0aF3vh2eba0HiwI

Outsource bookings (outsource_P / \_N / \_T) and blank-trailor bookings do NOT go here.

1. List the tabs again each time (the user adds and renames tabs). Find the tab whose name covers the booking date, e.g. `20-22/12/2026 กทม ใต้` for 20/12 or 22/12, `23-25/12/2026 กทม ใต้` for 23/12 or 25/12. Some tabs are a single date.
2. No tab covers the date, or the date is in the middle of a range (e.g. 29 in 28-30): tell the user and ask which tab and table to use.
3. Each tab has two tables with the same columns: Date, Booking, Pick, Drop, Name, Number, Brand, Model, Registration, Balance, Price, Remark, Status.
   - First table (top) = first date in the tab name (trip out of Bangkok). Write Booking = `Booking`, Drop = the place the user gives, Name = name. Leave Pick empty.
   - Second table (below the gap) = later date (return trip). Write Booking = `Booking`, Pick = the place the user gives, Name = name. Leave Drop empty.
4. Write in the first truly empty row inside that table. Status already shows `Unpaid` there: don't overwrite it. Don't touch the totals rows. If the table has no empty row left, tell the user instead of writing over the totals.
5. Place names are lowercase English as in the sheet (bangkok, hatyai, phuket, surat, nakhonsi, trang, krabi, phangnga, ...). If the user didn't give a place, always ask.
6. Pick and Drop cells have a dropdown. If the user's spelling is not a dropdown value (e.g. "phanggha"), write the matching dropdown value instead (e.g. "phangnga") and say so in the report. Read the allowed values from the cell's data validation (spreadsheets.get with fields sheets.data.rowData.values.dataValidation) or from the spelling already used in the tab. If no dropdown value clearly matches, ask. User rule, 2026-12-26.
