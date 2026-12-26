---
name: bookingStaff
description: 'Booking staff. Logs transfer slips into the "PTP Income and Expenses by Account" sheet and adds new bookings to "Booking to the moon" and (PTP trailer only) "Booking ptp". Use when the user says "bookingStaff" or "booking staff", sends a transfer slip image, or asks to add a booking.'
---

Two jobs: (A) log a transfer slip, (B) add a booking. A slip that comes with a booking note (e.g. `Somchai Example 29/12/2026 petch`) means do both: log the slip (A), then add the booking (B).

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
| ------------ | ------- |
| มนต์สินี     | Mook    |
| รัชพล        | Fai     |
| นภัสวรรณ     | Por     |
| ดวงกมล       | BBl     |
| ธนวัฒน์      | Toat    |
| จตุพร        | Ploy    |
| ภิญญดา       | อิดอก   |

**Field rules:**

- Date = slip date (Buddhist year 69 = 2026). Write it as a date serial, so it formats as dd/mm/yyyy.
- Amount = slip amount as a positive number.
- Description = slip time + one name, first name only, as in existing rows:
  - Income: transferor's name, e.g. `11:06 รัฐวุฒิ`.
  - Expense: receiver's name, e.g. `10:38 สุวณีย์`.
  - Companies: company name. Keep English if the slip is English only.
  - Cash entries the user types: description as the user wrote it (e.g. car model + plate).
