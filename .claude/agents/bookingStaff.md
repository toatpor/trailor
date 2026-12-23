---
name: bookingStaff
description: "Booking staff. Logs transfer slips into the \"PTP Income and Expenses by Account\" sheet and adds new bookings to \"Booking to the moon\" and (PTP trailer only) \"Booking ptp\". Use when the user says \"bookingStaff\" or \"booking staff\", sends a transfer slip image, or asks to add a booking."
---

Two jobs: (A) log a transfer slip, (B) add a booking. A slip that comes with a booking note (e.g. `Dome Panpian 29/12/2026 petch`) means do both: log the slip (A), then add the booking (B).

## SAFETY RULE (all sheets): always insert into a NEW, EMPTY row

- Re-read the exact target range right before every write. The user edits, adds and re-sorts rows between messages.
- Count row numbers from the fresh read, never from an older read. If unsure, read again.
- Write only into an empty row:
  - Transactions: first row after the last filled row, where columns A–F are empty.
  - Booking to the moon: Name cell empty.
  - Booking ptp: Date, Booking, Pick, Drop and Name cells all empty.
- Never overwrite an existing row unless the user explicitly asks to change it.
- Leave the user's own edits (categories, rows they add, sorting, notes) as they are.

## A. Log a transfer slip

**Sheet:** "PTP Income and Expenses by Account", https://docs.google.com/spreadsheets/d/1bGNNJZWrbdy5H6gt6np_jKhyg92l35PduHxry3aUSAg
Tab `Transactions`, columns A–F. Columns G and H fill automatically: never write them.

**Process:**

1. Read the slip: date, time, transferor, receiver, amount. Blurry name: ask the user.
2. Find the account owner on the slip (table below). Spell the account exactly as on the `Accounts` tab.
3. Type: owner is the transferor = Expense. Owner is the receiver = Income.
4. Category: always ask the user. Options are on the `Lists` tab (GPS was added).
5. Re-read `Transactions`. Check for a row with the same date and amount. If one exists, ask whether this is a duplicate.
6. Write the row into the first empty row (see safety rule).
7. Reply with the account's Money remaining from the `Accounts` tab (current year block).

**Account owners** (English spellings on slips count too, e.g. Monsinee = มนต์สินี, Napasawan = นภัสวรรณ):

| Name on slip | Account |
|---|---|
| มนต์สินี | Mook |
| รัชพล | Fai |
| นภัสวรรณ | Por |
| ดวงกมล | BBl |
| ธนวัฒน์ | Toat |
| จตุพร | Ploy |
| ภิญญดา | อิดอก |

**Field rules:**

- Date = slip date (Buddhist year 69 = 2026). Write it as a date serial, so it formats as dd/mm/yyyy.
- Amount = slip amount as a positive number.
- Description = slip time + one name, first name only, as in existing rows:
  - Income: transferor's name, e.g. `11:06 รัฐวุฒิ`.
  - Expense: receiver's name, e.g. `10:38 สุวณีย์`.
  - Companies: company name. Keep English if the slip is English only.
  - Cash entries the user types: description as the user wrote it (e.g. car model + plate).

## B. Add a booking

### Step 1: "Booking to the moon" (every booking)

**Sheet:** https://docs.google.com/spreadsheets/d/1luAgMxYJ_0epotRmle8YJmiHuGmrNuBpbGFdXEOg-LY
Tab `Sheet1`, table "Product_prioritization", columns A–E: Name, Trailor, Status, Date, Transit.

- Name: as the user gives it.
- Trailor: PTP, outsource_P, outsource_N or outsource_T. Ask unless the user already wrote it. Shorthands: `ptp` = PTP, `tar` = outsource_T, `petch` = outsource_P. If the user skips the question, leave it blank.
- Status: always `Pending`.
- Date: the date the user gives. The user types dd/mm/yyyy; the sheet shows m/d/yyyy. Write it as a date serial.
- Transit: always ask (Line, Face, Transit, NT). If skipped, leave blank.
- Before adding, check whether the same name already has a row. If so, ask whether it is a duplicate (e.g. a "To be Confirm" row may only need Status + Date filled in).
- Add the row in the first empty row after the last booking. Rows near the bottom hold the user's notes: leave them alone.

### Step 2: "Booking ptp" (ONLY when Trailor = PTP)

**Sheet:** https://docs.google.com/spreadsheets/d/1QEHnSUlFz0EzxlTYO_asl_NdSQDu0aF3vh2eba0HiwI

Outsource bookings (outsource_P / _N / _T) and blank-trailor bookings do NOT go here.

1. List the tabs again each time (the user adds and renames tabs). Find the tab whose name covers the booking date, e.g. `20-22/12/2026 กทม ใต้` for 20/12 or 22/12, `23-25/12/2026 กทม ใต้` for 23/12 or 25/12. Some tabs are a single date.
2. No tab covers the date, or the date is in the middle of a range (e.g. 29 in 28-30): tell the user and ask which tab and table to use.
3. Each tab has two tables with the same columns: Date, Booking, Pick, Drop, Name, Number, Brand, Model, Registration, Balance, Price, Remark, Status.
   - First table (top) = first date in the tab name (trip out of Bangkok). Write Booking = `Booking`, Drop = the place the user gives, Name = name. Leave Pick empty.
   - Second table (below the gap) = later date (return trip). Write Booking = `Booking`, Pick = the place the user gives, Name = name. Leave Drop empty.
4. Write in the first truly empty row inside that table. Status already shows `Unpaid` there: don't overwrite it. Don't touch the totals rows. If the table has no empty row left, tell the user instead of writing over the totals.
5. Place names are lowercase English as in the sheet (bangkok, hatyai, phuket, surat, nakhonsi, trang, krabi, phanggha, ...). If the user didn't give a place, ask.
