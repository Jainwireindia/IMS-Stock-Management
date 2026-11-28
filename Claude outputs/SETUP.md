# IMS Stock v2 — setup (Dashboard v1.2.6 · Entry v2.5.2 · Sheet Check v2.1.1 · Sheet Script v2.4.0)

Two tools now share one sheet script and one login:

| File | What it is | Who uses it |
|---|---|---|
| `index.html` | **IMS Stock Dashboard**: dashboard, current stock, all reports | Users (current stock only), management admins, staff admins |
| `entry/index.html` | **IMS Stock Entry**: production, loading list, quick entry, godown transfer | Staff admins only |
| `Code.gs` | Sheet script for the **copy** of the IMS sheet | — |

## 1. Sheet script (do this first)

1. Open the copy of the IMS sheet → Extensions → Apps Script.
2. Select everything in Code.gs, paste the new **Code.gs v2.2.0** over it.
3. On the `PASSWORD` line, type the same password you use today, between the quotes. It becomes the password of the first login (**admin**, staff admin) and keeps old entry tools (v1.9.x) working until they are replaced.
4. Save. Then **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. The web app URL stays the same, so nothing else changes.

## 2. Logins (hidden USERS tab)

The first time any tool talks to the script, a hidden tab **USERS** is created:

| Username | Password | Role | Name | Active |
|---|---|---|---|---|
| admin | (your password) | staff | Admin | yes |

To see it: in the sheet, **View → Hidden sheets → USERS** (or right-click any tab → Show sheet). Hide it again after editing.

- **Role** = `user` (password only, sees Current stock), `management` (dashboard + reports, no entry tool) or `staff` (everything, including the entry tool).
- For **user** logins leave Username empty; only the password is asked.
- Change the **Name** of the admin row to your own name: it is written in TOOL LOG as "By".
- **Active** = `no` blocks a login. Changing a password or setting Active to `no` logs that person out on their next click.
- 8 wrong tries on one username locks it for 10 minutes.
- A login stays valid on a device for 14 days or until "Log out".

## 3. Putting the tools online (GitHub Pages)

Keep this folder layout so the login carries over from the dashboard into the entry tool:

```
ims/
  index.html          ← the dashboard
  entry/
    index.html        ← the entry tool
```

Share one link: `https://jainwireindia.github.io/<repo>/ims/`. Staff admins open the entry tool from the menu (**IMS Stock Entry**) without logging in again; the entry tool has a link back to the dashboard. Logging out in either one logs out of both in that browser.

## 4. Production (entry tool)

1. **Paste the messages**: BB1 day, BB1 night, BB2 day and BB2 night, all in one go, then **Read messages**. The coloured tags show which messages were found and how many lines each had; lines that could not be read are listed so you can check them.
   - BB1: every item goes into stock at BB1; the weight (Wt) × count is the wire used, with the wire picked once per name and remembered.
   - BB2: only the **Coiling machine** rolls go into stock at BB2. The M-2 / M-3 counts are used for the Excel only. The **Wire used** lines go to STOCK OUT as Usage (Gi wire of that size, picked automatically).
2. **Type the photo items** (chainlink M1 / M2 and barbed wire): machine, day / night, name as in the Excel, rolls and total kg. The wire used is filled in and remembered. Type only the kg of wire **given** from stock that day: that is what goes to STOCK OUT as Usage. Blank or 0 = no new wire given (they used wire already at the machine), so nothing is taken out. A sum works: `5.2+210.71-10.15`. Two wires (Tata + Supreme) get a kg box each; fill one, both or neither.
3. **Check and save**: confirm names and wires (remembered next time), then **Save**. **Download Excel** gives the office production sheet (same layout, formulas and colours as the office file); it can be downloaded before or after saving.

The page keeps what you pasted and typed if the browser is closed before saving. A production save is refused as a duplicate only when the same set of messages for the same date was already saved, so the night messages can be saved later on their own.

Settings → **Production messages** (shared by every PC): BB2 wire sizes in the Excel names (`2=1.95, 2.2=2.15`), BB1 teams that are always listed as "off" (`6`), the number the BB1 night teams start from (`3`), and the BB2 team names (`TEAM A, TEAM B, TEAM C, TEAM 4`).

## 5. What was removed from the entry tool

Dashboard, current stock list and every report moved to the dashboard tool. The entry tool keeps: Production, Loading list, Quick entry, Godown transfer, Saves & undo, the outbox (saves instantly, sends in the background) and the Sync report.

## 6. Loading list: one item from two godowns

In the loading-list table every row has a **Split** button. It adds a line under the row for the same item. If the first godown has less than the list quantity, the first line keeps what that godown has and the new line gets the rest, from the godown with the most stock. Otherwise type the quantities yourself (3 + 2). The **In list** column shows the parts (for example `3 + 2 = 5 ✓`) and a warning appears if they do not add up to the list quantity. **+ Add a line** adds an item that is not in the uploaded list. Split and added lines are saved as separate STOCK OUT rows (Sales) and do not change what the tool learns for that item name.

## 7. Added in the other chat (now merged)

- **Sheet check** (staff only): `ims/entry/sheet-check.html`, opened from the entry tool menu. Upload the Original IMS sheet and the Entry copy as .xlsx files; it lists entries and stock that differ. It works in the browser only and needs no change in Code.gs.
- **Dashboard v1.0.4**: a godown picker (All / WH / BB2 / BB1) on Stock movement, Negative stock, Month-end and Slow & dead stock; Stock movement shows one line per item and opens to every entry with the stock after it (7 days / 1 month / 1 year / custom DD-MM-YYYY dates); Negative stock shows since when, how it went negative and whether it came back; item names in reports are plain text and the item card opens only from Current stock (not for the plain user login).

## 8. v2.1.0: faster login, a check every minute, report order

**Update the sheet script too** (section 1: paste Code.gs v2.1.0, keep your password on the PASSWORD line, deploy a new version). The new pages still work with Code.gs v2.0.0, but then the login takes two trips and there is no minute check.

- **Login**: one card with **User / Admin** tabs, show-password eye, Caps Lock warning, the admin username is remembered, and the steps (checking the login → loading → building) are shown with seconds. The login and the data now come in **one trip** to the sheet, and the sheet script is woken up while the password is typed.
- **Saved copy**: both tools keep the last data in the browser (IndexedDB instead of localStorage, which was too small for both tools on one site). Opening the page again shows it at once and then checks the sheet.
- **Minute check (sheet → tool)**: every minute, while the page is open and on screen, the tools ask the sheet for its change number. Nothing changed → a tiny answer. Only new rows (saves from the tool) → only those rows are sent. A hand edit in the sheet → the whole sheet is sent again. A full reload also happens every 30 minutes, to be safe. The header shows "checked hh:mm" (dashboard) or in the status chip (entry tool).
  - Hand edits are noticed by the `onEdit` function in Code.gs. It runs by itself, nothing to set up.
  - New figures go straight into the open page and keep the tab, godown, period and sort. While an item card is open or a box is being typed in, they wait (the "Newer data · show" button appears) and come in after.
  - The entry tool does not check while a save is on its way.
- **USERS**: the list is kept for 5 minutes to save a sheet read on every click; a hand edit in USERS clears it at once.

**Report order**
- Lists of items now open in **category order** (the category order from Settings, then the order of CURRENT STOCK), like Current stock: Current stock, Slow & dead stock, Negative stock (all lists), Month-end, Production report, Stock movement (with a Category order / A–Z switch), Zero sales.
- Reports that rank items keep their own default: Restock list (days left), Top movers and the slowest / lowest 20, Production vs sales (made − sold), Wire usage (used), Wire to order (kg), Inventory turns and Item turns (turns).
- Click any heading to sort. After sorting, a **↺ Default order** button appears above the table and puts it back. On a phone (cards instead of rows) the headings show as small **Sort:** buttons.

**Same as the v1.0.4 changes, now on more reports**
- Godown picker (All / WH / BB2 / BB1): now also on Top movers (report), Production report, Production vs sales and Wire usage. Not on Restock list or turns: red/green levels and turns are for all godowns together.
- Custom period (DD-MM-YYYY to DD-MM-YYYY): now also on Top movers (report), Production report, Production vs sales and Wire usage.
- Click an item to see the entries behind the figure (like Stock movement / Negative stock): Production report (production entries), Production vs sales (production + sales), Wire usage (usage + sales), Top movers bottom lists (sales). The item card still opens only from Current stock.

## 9. v2.2.0: the new sheet, the Godown column, transfers

### Setting up the new sheet ("IMS Stock Entry & Stock Register WH, BB2, BB1")
1. Open the new sheet → Extensions → Apps Script. Delete what is there, paste **Code.gs v2.2.0**.
2. Type your password on the `PASSWORD` line (it becomes the password of the first login **admin**). Save.
3. At the top, pick **setupSheet** in the function list and press **Run**. Allow the permissions (Advanced → Go to … → Allow) the first time.
   It makes (and never changes what is already there):
   - **USERS** (hidden) with the admin login, **TOOL LOG**, **TOOL ALIASES**
   - **GODOWNS**: WH, BB2, BB1 (internal) and Jain EKM, Jain Calicut, Jain Kannur, Jain Office (branch), with the other names the loading list may use ("Jain CLT", "Jain KNR", "Jain Ernakulam" …). Add a branch or another name here any time.
   - **STOCK IN / STOCK OUT column F "Godown"**: a dropdown from the GODOWNS tab, and colours: red = a transfer from 05-11-2026 with no godown, or the godown is the row's own location; yellow = a godown on a row that is not a transfer.
   - After this, reopening the sheet shows an **IMS Tool** menu with "Set up the sheet" (safe to run again).
4. **Deploy → New deployment → Web app**, Execute as **Me**, Who has access **Anyone** → Deploy → copy the **Web app URL**.
5. The tools still point to the old sheet's URL. Send the new URL so it is put into both tools (one line, `DEFAULT_URL`), or on each PC open the entry tool → Settings → paste it → Save URL & reconnect (that browser's dashboard uses it too).
6. Logins: the new sheet has its own USERS tab, so add the other logins again (section 2). Everybody logs in once more.

The old LOCATION LIST tab is not touched by the tools.

### How transfers are written now
| What | STOCK OUT row | STOCK IN row |
|---|---|---|
| BB1 → WH (64 sheets) | Location BB1 · Transfer Out · Godown **WH** | Location WH · Transfer in · Godown **BB1** |
| WH → Jain Calicut | Location WH · Transfer Out · Godown **Jain Calicut** | — (the stock is at the branch) |
| Jain EKM → WH | — | Location WH · Transfer in · Godown **Jain EKM** |

- **Entry tool → Godown transfer**: From / To lists have the branches too. Each row shows what it writes (OUT + IN, OUT only, IN only).
- **Entry tool → Loading list**: a customer heading that is one of our branches (Jain Calicut / CLT, Jain Kannur / KNR, Jain EKM, Jain Office, or any other name in the GODOWNS tab) is saved as **Transfer Out** with that branch in Godown, not as Sales. The heading shows a "Transfer to …" tag and the Save button counts them.
- The sheet script refuses a transfer without a godown, or with its own location as the godown.

### Dashboard
- **Stock movement** (All godowns): a transfer between WH, BB2 and BB1 is **one line**: "Transfer BB1 → WH", Godown "BB1/WH", Out 64, In 64. The total stock does not change when both sides are entered. If one side is missing (from 05-11-2026) the line says so, e.g. "Transfer in at WH not entered", and the total shows the real (wrong) figure. One godown picked: "Transfer to WH" / "Transfer from BB1".
- **New report: Transfers** (Reports → Stock → Transfers): every transfer in the period, with godown picker, period (incl. custom), filter (All / Not matched / Between godowns / Other branches), status per transfer (Matched, Transfer in not entered, Transfer Out not entered, Qty differs, Godown not marked, To branch, From branch) and a **By route** table (BB1 → WH, WH → Jain Calicut …). Download for Excel.
- How it matches: same item, the Godown column pointing at each other, same quantity, up to 3 days apart (a different quantity on the same or next day = "Qty differs"). Entries **before 05-11-2026** (no Godown column then) are matched on the same day and quantity, and are never marked as a problem.
- **Data checks**: "Transfer out minus transfer in" now leaves out the branches; new row "Transfers not matched (from 05-11-2026)".
- Transfers to a branch lower the total stock (Negative stock treats them as real OUT entries).

## 10. v1.2.2 / v2.2.2
- Item card: **Lowest stock** and **Highest stock** with the date (the latest date it was at that level). On every date the IN entries are counted first, then the OUT entries; so the lowest point of a day is its closing stock and the highest is after that day's IN entries. The same order (IN first) is used everywhere the entries are listed: Last movements, Stock movement, Negative stock.
- Item card Last movements now uses the same lines as Stock movement (a transfer between godowns = one line). If the entries do not add up to the CURRENT STOCK figure, the card says so.
- Light theme: the pages now tell the browser they have their own light and dark look, so browsers that force dark pages (Opera GX "Force dark pages", Chrome's auto dark) leave the light theme alone. If a browser still darkens it, turn that setting off for this site.

## 11. v1.2.4 / v2.2.4 / Sheet Script v2.2.1: edits in the sheet always reach the tools
- The change number now also carries a fingerprint of the CURRENT STOCK tab. Any change of stock (a renamed item, a changed quantity, a deleted row) changes it, even when the sheet's onEdit did not run (for example when another script file in the project also has an `onEdit`).
- When only "new rows" came in but CURRENT STOCK and the entries now disagree in a new way, the tools read the whole of STOCK IN / STOCK OUT again at once.
- New figures are always shown (before, a renamed item that left all totals the same was not redrawn).
- Opening the page and the ↻ button read the whole sheet.

## 12. v2.3.0: Copy to the original sheet (Entry tool + Sheet Script v2.3.0)
- New page **Copy to original sheet** in the entry tool menu. It shows, per tab (STOCK IN, STOCK OUT, HELPER SHEET), every row written on the chosen day (default today, DD-MM-YYYY): rows saved by the tool and rows typed or pasted in this sheet ("in sheet" tag).
- **New rows** (added at the end today): press **Copy**, open the same tab in the original IMS sheet, click column A of the first empty row, Ctrl+V. STOCK IN / OUT copy columns A–F (Date, Product, Qty, Location, Type, Godown), HELPER SHEET A–B (Product, Category).
- Copied rows turn faded (remembered in that browser for 30 days). Copying again is never blocked: the button becomes "Copied ✓ · copy again"; if more rows came in after a copy, the main button copies only the ones not copied yet.
- **Changed rows** (rows that existed before today and were edited today) are listed apart: change them by hand in the original at the same row.
- The script keeps this list per day in its properties for 30 days. It starts counting from the moment Code.gs v2.3.0 is deployed: rows written before that are not listed.
- Folders: GitHub site = `E:\Github Repositories\IMS-Stock-Management` (index.html, entry\index.html, entry\sheet-check.html). Backend, setup notes and backups = `E:\Project Claude\IMS Stock Manangement\IMS-Stock-v2` (Code.gs, SETUP.md, backup\).

## 13. Dashboard v1.2.5 / Sheet Script v2.3.1: Data checks you can open
- Every data check with a count now has **Show →**, which lists the rows / items behind it.
- **Qty typed with text** (new): a Qty cell like "5 Roll", "20.5mtr", "51.94 kg", "1 box" or "`41". CURRENT STOCK's formulas do not count such a cell, so the tools now do not either (before, they read the number and so disagreed with CURRENT STOCK — that was the "Log vs CURRENT STOCK difference"). Fix: type only the number.
- **Rows left out** (new): rows with no date, no godown or no quantity.
- **Names not in CURRENT STOCK**: shows each name with its entries per godown. Add them to HELPER SHEET (e.g. the "Wc 17x17x2mm…" items, category Half Inch Weldmesh).
- **Log vs CURRENT STOCK difference**: per godown, CURRENT STOCK / what the entries add up to.

## 14. Entry v2.3.1 / Sheet Script v2.3.2: one category list (HELPER SHEET column G)

- The category list is HELPER SHEET column G, from G2 down. Column B is a dropdown from it.
- "+ New product" in the entry tool shows a category dropdown with the column G list, in the same order.
- If a category is typed with other capitals or spaces ("spl chainlink"), the tool saves the list's own spelling ("SPL Chainlink").
- A category that is not in the list needs "+ New category…". The script adds it at the end of column G first, then writes the product row. Without that choice, the script refuses it.
- Set column B's dropdown range as open-ended (=G2:G) so new categories at the bottom of G work in the dropdown.
- Keep the original sheet's column G list in step: when the tool adds a category, add the same name to the original sheet's column G too.
- Column G should have no repeats. "Pvc wire" and "Pvc Wire" are both there now: delete one, and the tool keeps the first.

## 15. Entry v2.4.0: BB2 half-inch as WC rolls + coiling

WC = rolls without coiling (category "Half Inch Weldmesh WC").

- **M-2 / M-3 lines** (e.g. `2mmx5ft = 8 roll normal (65kg)`): 8 rolls go into STOCK IN as Production of the WC item, at BB2.
  The wire comes out of STOCK OUT as Usage: rolls × kg per roll (8 × 65 = 520 kg of Gi Wire 2mm).
  The weight can be on the same line or the next one, with or without "kg": `(65.kg)`, `(58.500)`.
- **Coiling machine lines** (e.g. `2mmx5ft - 9 Roll Normal`): 9 rolls of the coiled item go into STOCK IN, and 9 rolls of the WC item come out of STOCK OUT as Usage.
  Rolls that were not WC (e.g. 1.3mm) get **No WC**: only the stock in is saved.
- **First time:** the tool suggests the WC item by size (same ft, Lite / normal, nearest mm). The person checks and confirms, or picks another.
  The choice is remembered (TOOL ALIASES) and used next time, like the item names.
- **The message's "Wire used" lines** are no longer used for stock. The tool only compares their total with rolls × kg per shift and warns if they differ.
- **WC items must exist in HELPER SHEET.** E.g. 2.2mm wire rolls need "WC 17x17x2.3mmx4 lite"; add it with "+ New product" (category "Half Inch Weldmesh WC").
- **The office Excel** keeps the same layout, with the colours of the office file: yellow headers, grey "off" rows, purple totals, orange barbed, green chainlink and summary.

Folders on the home PC: GitHub `D:\Github Repository\IMS-Stock-Management`, backend + backups `D:\Claude Projects\IMS Stock Management`.

## 16. Entry v2.4.1: Clear on the copy page

- **Clear N copied** (on each tab) and **Clear all copied** (at the top) hide rows that were already copied, so they stop showing on the page.
- **Clear N changed** hides the "changed" rows without copying them, e.g. after the whole sheet was pasted.
- **Undo last clear** brings back the last clear. Press it again for the one before, up to 10 clears.
- Clearing is only on that device. Nothing changes in the sheet. A cleared row that changes again shows again.

## 17. Entry v2.4.2 / Sheet Script v2.3.3: open the sheets from the copy page

- **Open original sheet ↗** at the top of the copy page opens the original IMS sheet (MIS).
- Each tab has **Open original STOCK IN / STOCK OUT / HELPER SHEET ↗**, which opens that tab directly, and a small link to the same tab in this tool's sheet.
- The script reads the tab links of the original sheet once and remembers them for 6 hours. It only reads; it never writes to the original sheet.
- If the script can't open the original sheet (no access), the button opens the original sheet at its first tab.

Folders: office PC `E:\Github Repositories\IMS-Stock-Management` + `E:\Project Claude\IMS Stock Manangement\IMS-Stock-v2`; home PC `D:\Github Repository\IMS-Stock-Management` + `D:\Claude Projects\IMS Stock Management`.

## 18. Entry v2.5.0 / Sheet Script v2.4.0: Stock count (physical stock)

Menu: **Stock count**. The script makes a **STOCK COUNT** tab in this tool's sheet on the first save. The original sheet is never touched.

**Enter count**
- Pick the godown (WH / BB2 / BB1) and the count date. Filter by category or search, and type what is physically there.
- Leave an item empty if it wasn't counted; type 0 if there is none. Enter moves to the next item.
- The tool stock is taken at the moment you type an item, and the difference shows straight away.
- The count is kept on that device, separately for each godown, until **Save count**, so counting can take several visits.

**Differences & corrections**
- Saved counts are listed newest first, showing items that differ (tick "show items that matched" for the rest).
- Each item shows: tool stock then, physical, difference, and tool stock now.
- **Make correction** saves one Stock correction row per ticked item, dated with the correction date: into STOCK IN if the godown has more, into STOCK OUT if less. The count rows become **Corrected**. Copy the new rows to the original sheet from **Copy to original sheet**.
- **Ignore selected** keeps the count without a correction; **Reopen selected** undoes that.
- A correction undone in Saves & undo shows as Open again. Pressing Make correction twice never saves twice.

## 19. Dashboard v1.2.6 / Entry v2.5.1 / Sheet Check v2.1.1: easier date fields

Every DD-MM-YYYY field, in all three pages:
- **Typing:** 28112026 becomes 28-11-2026; the dashes come by themselves.
- **Fixing one part:** select the day, month or year and type; the rest stays where it is.
- **Moving between parts:** Backspace before a dash deletes the digit before it. Typing "-", "/" or "." moves to the next part.
- **Leaving the field:** 5-1-26 becomes 05-01-2026. An impossible date (31-02-2026) gets a red border.
- **Calendar button** in the field opens a date picker.

## 20. Entry v2.5.2: loose wire in kg + smarter narrow layout

- **Loose wire in kg:** GI Wire, Tata wire, PVC wire and Supreme wire are kept in kg, so their **Qty box turns yellow** in Loading list, Quick entry and Godown transfer.
  - The loading list also shows a note with how many there are.
  - Saving is never blocked.
  - Fine GI wire (gauge sizes like 20g), MS wire, barbed wire and nails stay normal.
- **Narrow screens** (split view, mobile): each row wraps as one card.
  - IMS product and Qty sit side by side. The item takes the space and Qty stays compact.
  - Then Nos / Total and the godown, then the rest.
  - Parts move to the next line only when there is no room.
