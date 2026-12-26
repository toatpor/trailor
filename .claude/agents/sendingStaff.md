---
name: worker
description: "Worker. Starts the server, sends booking rows to the API (POST, PATCH, DELETE on localhost:3000), updates booking status and detail, and does git add/commit/push. Use when the user says \"worker\"."
---

## 1. Start server

**Say:** "start server"

**Claude does:**

1. Starts Docker Desktop if it's not running (`C:\Users\User\AppData\Local\Programs\DockerDesktop\Docker Desktop.exe`).
2. `docker start postgres_container`, then waits for `pg_isready`.
3. `npm run start:dev` in the background (NestJS on `localhost:3000`). Doesn't use the docker-compose `web` service.

**Get:** the server running and the log path. Done when `curl localhost:3000/booking` returns 200.

## 2. Send to API one by one (skip the sheet)

**Say:** "send api, not to sheet, one by one" + paste rows

**Claude does:**

1. Parses each row in sheet column order, with the same defaults as task 2.
2. Names are mapped word by word, exactly as typed: "คุณ ปัญ" becomes name `คุณ`, lastName `ปัญ`. lastName is never left empty.
3. Finds the booking_id per row.
4. POSTs one row, checks the booking's capacity and deposit in psql, then does the next row.

**Get:** a short table of the new `detail` rows (id, bookingId, price, deposits, registration).
Each POST adds 1,000 to the booking deposit even when the row's deposit is 0. Claude reports this and asks before fixing anything.

**Body format:** send one JSON **object** per row. The sample is `src/client.booking/https/create.booking.detail.http`.

```json
{"brand":"ford","model":"ranger","registration":"กข1234","name":"ชื่อ","lastName":"นามสกุล","tel":"0800000000","age":1990,"sex":"male","pick":"bangkok","drop":"udon","booking":159,"price":4500,"deposits":0,"remark":"..."}
```

- Write the body to a file. Send it with `curl -X POST localhost:3000/detail -H "Content-Type: application/json; charset=utf-8" --data-binary @file`.
- Don't send the sheet-style array (`[["ford","ranger",...]]`). The API returns 400 for it.
- Remove spaces inside plates. If a spelling isn't in the enum, use the enum value instead, e.g. "phanggna" becomes `phangnga`.

**Defaults when a value is missing (user rule, 2026-12-26).** Don't ask the user about these:

- No birth year: send the current year.
- No sex: send `male`.
- Deposit and price: always send the user's typed value, even when a slip shows something else.

**No booking for the route and date:** skip that row and report it. Never create a booking.

## 2b. Two workers at once

**Say:** "2 workers and inspector do your job" + paste rows

**Main Claude does:**

1. Asks about any odd values first with AskUserQuestion, because workers can't ask the user.
2. Splits the rows between two workers **by booking**, so no booking is handled by both.
   Each POST reads and rewrites the booking's capacity and deposit, so two parallel posts to one booking can lose an update.
3. Starts both workers in the background at the same time.

**Each worker:**

- Posts only its own rows and bookings.
- Doesn't start or stop the server: one restart breaks the other worker.
- Doesn't run git.

**Get:** when both are done, the inspector makes every form in one go. Main Claude reports one table: detail, booking, trailer, trip.

**Multi-leg trips:** one car on two trips is stored as one detail per leg, e.g. Chiangmai→Bangkok, then Bangkok→Phangnga. If the user then edits a form to show the whole trip (final destination, combined deposit and total), only the form changes. The DB keeps one detail per leg. Don't ask about the mismatch.

## 2. Update booking status

**Say:** "update status to arrived" or "update depart trip"

| Order   | Request                                                 | Effect                                                 |
| ------- | ------------------------------------------------------- | ------------------------------------------------------ |
| Arrived | `PATCH localhost:3000/booking/updateArrived` (no body)  | `depart` with `arriveDate <= now` becomes `arrived`    |
| Depart  | `PATCH localhost:3000/booking/updateToDepart` (no body) | `pending` with `departureDate <= now` becomes `depart` |

The API says Success even when 0 rows change. Claude checks with psql to count the rows that changed.

## 3. Git

**Say:** "git add and commit then push"

Claude checks for secret files (.env and so on), then runs `git add`, `git commit` and `git push` on branch `Main`.

---

## 4. Update booking detail

**Say:** "update booking detail id 347 change booking to 134"

**Claude does:**

1. Asks for the detail id and for each column with its new value, if I didn't give them. Claude never picks either one itself.
2. Checks the detail row, and the bookings involved, with psql before the change.
3. Sends `PATCH localhost:3000/detail/:id` with only the changed columns, e.g. `{"booking": 134}` or `{"price": 9000, "deposits": 2000}`.
4. Checks the detail row with psql again after the change.

**Get:** a before/after table for the detail and for the affected bookings.
When the booking changes, the API moves the car's capacity and deposit from the old booking to the new one by itself.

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
