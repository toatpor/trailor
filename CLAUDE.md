# Tasks I give Claude

A list of the jobs I hand to Claude in this repo: what to say, what Claude does, and what I get back.
Full rules for each task are in Claude's memory folder:
`C:\Users\User\.claude\projects\c--Users-User-Desktop-trailer\memory\`

---

## 1. Start server

**Say:** "start server"

**Claude does:**

1. Starts Docker Desktop if it's not running (`C:\Users\User\AppData\Local\Programs\DockerDesktop\Docker Desktop.exe`).
2. `docker start postgres_container`, then waits for `pg_isready`.
3. `npm run start:dev` in the background (NestJS on `localhost:3000`). Doesn't use the docker-compose `web` service.

**Get:** the server running and the log path. Done when `curl localhost:3000/booking` returns 200.

---

## 2. Fill booking sheet

**Say:** paste booking rows and ask to fill the "booking" sheet.

**Sheet:** Google Sheet "booking", tab "Untitled".
Columns: brand, model, registration, name, lastName, tel, age, sex, pick, drop, booking, price, deposits, remark.

**Rules:**

- tel is written with a leading `'` so the first 0 stays.
- age = birth year. If it's missing, use the current year.
- sex is required. If it's missing, use `male`.
- booking = booking_id, found in the DB by departure date and route (see [Route provinces](#route-provinces)).
- No departure date, or no match: Claude lists the bookings and asks.

**Then:** say "send api" and Claude POSTs every sheet row to `localhost:3000/detail`. Each POST adds +1 capacity and +1000 deposit, so rows are never sent twice. After that I clear `A2:Z` and keep the header.

---

## 3. Send to API one by one (skip the sheet)

**Say:** "send api, not to sheet, one by one" + paste rows

**Claude does:**

1. Parses each row in sheet column order, with the same defaults as task 2.
2. Names are mapped word by word, exactly as typed: "คุณ ปัญ" becomes name `คุณ`, lastName `ปัญ`. lastName is never left empty.
3. Finds the booking_id per row.
4. POSTs one row, checks the booking's capacity and deposit in psql, then does the next row.

**Get:** a short table of the new `detail` rows (id, bookingId, price, deposits, registration).
Each POST adds 1,000 to the booking deposit even when the row's deposit is 0. Claude reports this and asks before fixing anything.

---

## 4. Update booking status

**Say:** "update status to arrived" or "update depart trip"

| Order   | Request                                                 | Effect                                                 |
| ------- | ------------------------------------------------------- | ------------------------------------------------------ |
| Arrived | `PATCH localhost:3000/booking/updateArrived` (no body)  | `depart` with `arriveDate <= now` becomes `arrived`    |
| Depart  | `PATCH localhost:3000/booking/updateToDepart` (no body) | `pending` with `departureDate <= now` becomes `depart` |

The API says Success even when 0 rows change. Claude checks with psql to count the rows that changed.

---

## 5. Vehicle inspection form (ใบตรวจรับรถ) PNG

**Say:** paste a booking row and ask to fill the inspection form.

**Row format:** `date trailer origin destination customer tel brand model registration remaining total remark`
Example: `01-12-2026 750108 hatyai bangkok อำนาจ 0887900526 toyota hilux-vigo ผธ3099 3900 4900 ผู้รับ คุณ อมลณัฐ 0954408320`

**Rules:**

- The larger number is the total, the smaller is the remaining. Deposit = total − remaining. A trailing third number is ignored.
- Driver by trailer: 750108 = แม็ก, 722735 = แบงค์, 746653 / outsource_petch = เหล็กกล้า.
- Other trailers (outsource_tar, outsource_one, ...) don't get a form. Those rows are skipped.
- Remote = Yes, 1. Belonging = No. Colour, inspectors and damage are left blank unless I give them.

**Get:** a PNG link. Script: `memory/inspection-form/fill.ps1`.

---

## 6. Trip summary PNG

**Say:** "summarize sheet 2-3/12/2026 กทม ใต้ in Booking ptp, give PNG, Thai"

**Claude does:**

1. Reads the trip tab from "Booking ptp" (read only, never edited).
2. Renders the PNG without photos and shows it.
3. Asks me for a screenshot of the photo area.
4. Crops each car by plate, then renders again with photos.

**Layout:** Thai title, 4 cards (จำนวนรถรวม, รายได้รวม, มัดจำรับแล้ว, เก็บปลายทาง), a navy outbound table and a teal return table, a photo strip under each table, and ข้อสังเกต notes. No total row.

---

## 7. Outsource summary PNG

**Say:** "visit my Booking ptp sheet and summarize trip for today depart and return group by outsource, give PNG"

**Source:** the "Outsource" tab of Booking ptp.

**Layout:** one group per outsource (outsource_petch, outsource_tar, outsource_one, PTP slide), each with a เที่ยวไป and a เที่ยวกลับ table.
Columns: # | ต้นทาง | ปลายทาง | ลูกค้า | เบอร์โทร | รถ | ทะเบียน | เก็บปลายทาง | หมายเหตุ
Cards: only จำนวนรถรวม + เก็บปลายทาง. **No price, cost, net or status.**
Photos: same screenshot flow as task 6.

---

## 8. Net income report (HTML)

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

## 9. Git

**Say:** "git add and commit then push"

Claude checks for secret files (.env and so on), then runs `git add`, `git commit` and `git push` on branch `Main`.

---

## 10. Update booking detail

**Say:** "update booking detail id 347 change booking to 134"

**Claude does:**

1. Asks for the detail id and for each column with its new value, if I didn't give them. Claude never picks either one itself.
2. Checks the detail row, and the bookings involved, with psql before the change.
3. Sends `PATCH localhost:3000/detail/:id` with only the changed columns, e.g. `{"booking": 134}` or `{"price": 9000, "deposits": 2000}`.
4. Checks the detail row with psql again after the change.

**Get:** a before/after table for the detail and for the affected bookings.
When the booking changes, the API moves the car's capacity and deposit from the old booking to the new one by itself.

---

## 11. Outsource round-trip check: NT Service vs Booking ptp (PNG)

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

## Route provinces

Used to choose the booking_id from the drop province and the departure date.

| Route            | Trailer                                | Provinces                                                                                                                                                                                     |
| ---------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PTP (south/west) | ptp_north = 722735, ptp_south = 750108 | phetchaburi, prachuap, chumphon, surat, nakhonsi, phuket, phatthalung, trang, hatyai, krabi, phangnga, samutsakhon, samutsongkhram, nakhonpathom, ratchaburi                                  |
| Isarn            | outsource_tar                          | saraburi, nakhonratchasima, buriram, surin, sisaket, ubon, amnatcharoen, yasothon, roiet, mahasarakham, khonkaen, udon, sakon, nakhonphanom, mukdahan, kalasin, nongkhai, nongbualamphu, loei |
| Chiangmai        | outsource_petch                        | ayutthaya, angthong, singburi, chainat, nakhonsawan, kamphaengphet, tak, lampang, lamphun, chiangmai                                                                                          |

If both ptp_north and ptp_south have a booking on the same date, Claude asks which one to use.

---

## General

- Output files come back as clickable links.
- Thai text is written as real characters, not `\u` escapes.
- No Python on this machine. Scripts use node or PowerShell.
