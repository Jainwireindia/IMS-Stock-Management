/* IMS Stock — Help (F1)
   One file for the IMS Stock Dashboard, the IMS Stock Entry tool and Sheet Check.
   Opens as a help pane inside the app (like Excel / Chrome help): the page under it stays exactly as it was.
   Open: F1, the "? Help" button (sync window / Sheet Check side menu), or any link with data-help="topic-id".
   Close: ✕, Esc, F1 again, or a click on the dimmed page.
   Each app may set window.IMS_HELP_APP ('entry' | 'dash' | 'check') and window.IMS_HELP_CONTEXT = () => 'topic-id'
   so F1 opens the help of the page that is on screen. */
(function () {
  'use strict';
  if (window.IMSHelp) return;
  const HELP_VERSION = '1.2.1';

  const APPS = { all: 'Start here', items: 'Item Master', entry: 'Entry tool', dash: 'Dashboard', check: 'Sheet Check' };
  const k = s => '<kbd>' + s + '</kbd>';
  const go = (id, t) => '<a href="#" data-help="' + id + '">' + t + '</a>';
  const steps = a => '<ol class="hs">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const list = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const ex = t => '<pre class="hx">' + t + '</pre>';
  const tip = t => '<div class="ht">' + t + '</div>';

  // ───────────────────────── topics ─────────────────────────
  // { id, app, title, short (one line, shown in the list and on top), body (HTML) }
  const T = [
  /* ===== ITEM MASTER ===== */
  { id: 'i-master', app: 'items', title: 'Item Master', short: 'Every product in one list: category, levels, wire, weight, other names — and rename / merge.', body:
    '<p>Open it with ' + k('F4') + ': in the dashboard also from the sync window (<b>Item Master</b>, before ? Help), in the entry tool also from the side menu. It opens over the page; ' + k('Esc') + ', ' + k('F4') + ' or ✕ Close takes you back where you were. ↗ opens it in its own window.</p>' +
    '<p>It shows the tabs as they are in one row per product: HELPER SHEET (name, category), Restock Order (levels, wire used, average weight, lead time, purchaser), Varient and item finder (other names) and CURRENT STOCK (stock). The tabs themselves are not changed in shape.</p>' +
    '<h4>Who can do what</h4>' + list(['<b>Management admin</b>: category, red / green level, rename and merge.', '<b>Staff admin</b>: all of that, plus wire used, average weight, lead time, purchaser, other names, a new category and a new product.', 'A plain <b>User</b> login does not see it.']) +
    '<h4>Finding items</h4>' + list(['Search by name, other name or category; pick a category.', '<b>With levels / No levels</b>: items that have (or not) a red or green level. <b>Below red</b>: total stock under the red level (shown in red).']) +
    '<h4>A blank red or green level</h4><p>Type the number straight in the dashed box and press ' + k('Enter') + ' (or click somewhere else): it is saved and locked. To change it later, press <b>Edit</b> on the row.</p>' +
    '<h4>Edit</h4><p><b>Edit</b> opens the row: name, category, red / green level (staff: also wire, weight, lead time, purchaser, other names). <b>Save</b> writes the changes. Green can not be below red.</p>' +
    '<h4>Rename and merge</h4>' + steps(['Change the <b>Item name</b> and press Save.', 'The tool shows every place the old name is (STOCK IN / OUT rows, HELPER SHEET, Restock Order, item finder, aliases, wire split, stock counts) and how many cells.', '<b>Rename everywhere</b> changes all of them at once. Formula cells are never touched (they are counted). CURRENT STOCK is not written: it is all formulas and picks up the new name from the HELPER SHEET by itself.', 'If the new name already exists, it is a <b>merge</b>: the old item\'s entries move to the existing one and the old item\'s own rows are cleared. Press twice to merge — a merge can not be undone here.']) +
    '<p>Names that differ only in capitals ("Wc 17x17…" and "WC 17x17…") can be fixed the same way: type the right spelling. The old name stays as an "other name", so loading lists that use it still match. Saves still waiting on a device with the old name are put on the new name.</p>' +
    '<h4>For the original sheet</h4><p>The tools never write in the original IMS sheet. Every change made here is listed under <b>For the original sheet</b>: make the same change there by hand (for a rename: Find and replace with "Match entire cell contents"), then tick <b>✓ Done in original</b>. Sheet Check shows "Name differs" until it is done.</p>' +
    '<h4>New product</h4><p>Staff: <b>+ New product</b> adds it to the HELPER SHEET with its category (the same as + New product in the entry tool).</p>' },

  /* ===== START HERE (all apps) ===== */
  { id: 'start', app: 'all', title: 'The IMS tools: what each one is for', short: 'Three tools, two sheets, one stock.', body:
    '<p>Stock for <b>Jain Angamaly</b> is kept in three godowns: <b>WH</b> (warehouse), <b>BB2</b> and <b>BB1</b>. Every movement is one row in <b>STOCK IN</b> or <b>STOCK OUT</b>; stock = everything in − everything out, per godown.</p>' +
    '<h4>The tools</h4>' + list([
      '<b>IMS Stock Entry</b> (entry tool): where entries are made — production, loading lists, quick entries, godown transfers, stock counts. Staff admins only.',
      '<b>IMS Stock Dashboard</b>: current stock, item cards and reports (top movers, restock, negative stock, production, wire…). Everyone with a login; a plain <i>User</i> login sees current stock only.',
      '<b>Sheet Check</b>: compares the original IMS sheet with the tool\'s sheet, to be sure both say the same.',
      '<b>Item Master</b> (' + k('F4') + '): every product in one list — category, levels, wire, weight, other names — with rename and merge. ' + go('i-master', 'Help') + '.']) +
    '<h4>The two sheets</h4>' + list([
      '<b>Original IMS sheet</b> (MIS): the company\'s own register. The tools never write into it.',
      '<b>Tool sheet</b> ("IMS Stock Entry – Stock Register", also called the <i>Entry copy</i>): the entry tool writes here, the dashboard reads from here. Rows saved in the tool are then copied into the original with ' + go('e-copy', 'Copy to original sheet') + '.']) +
    '<h4>Getting help</h4><p>Press ' + k('F1') + ' on any page, or <b>? Help</b> in the sync window (the green "Connected" pill at the top). The help opens beside the page; ' + k('Esc') + ' closes it and you are back where you were.</p>' +
    '<p>New here? Read ' + go('e-daily', 'The daily routine') + ' first.</p>' },

  { id: 'roles', app: 'all', title: 'Logins and who can do what', short: 'User, Management admin, Staff admin.', body:
    list(['<b>User</b>: dashboard, current stock only.',
      '<b>Management admin</b>: the whole dashboard and its reports, and the look settings.',
      '<b>Staff admin</b>: everything above, plus the entry tool and Sheet Check.']) +
    '<p>Logins (username, password, role, active yes / no) are in the hidden <b>USERS</b> tab of the tool sheet. To add a person, add a row there; to stop a login, set Active to <i>no</i> — they are logged out on their next sync.</p>' +
    '<p><b>Log out</b>: bottom of the side menu, or Settings → Log out. Logging out of the entry tool also logs out the dashboard in that browser.</p>' +
    tip('"Please log in again" or "Your login was changed" means the password or role in USERS changed. Log in with the new details.') },

  { id: 'sync', app: 'all', title: 'The sync window and ⟳', short: 'Is everything saved? Get the latest sheet and app version.', body:
    '<p>Click the green <b>Connected</b> pill at the top to open the sync window.</p>' + list([
      '<b>Connection</b>: Connected / Offline. Offline you can keep working: saves wait on this device and go when the internet is back.',
      '<b>Last checked</b>: when the tool last asked the sheet for changes (it does this by itself every few minutes).',
      '<b>Saves to the sheet</b>: <i>All saved</i>, or how many are waiting / need attention.',
      '<b>Problems, last 24 h</b>: slow or failed calls. A few are normal on weak internet; many → open the sync report.',
      '<b>Version</b>: the app version and the sheet script version.',
      '<b>Last saved</b> (entry tool): the latest Production, Loading list, Quick entry, Godown transfer and Stock count save. Click one to open it in Saves & undo with its details.']) +
    '<h4>Buttons</h4>' + list([
      '<b>⟳</b> (top right) or <b>Refresh now</b>: sends waiting saves, reads new rows from the sheet and checks for a newer version of the app. If there is one, the page reloads by itself when nothing is unsaved.',
      '<b>Read the whole sheet again</b>: use when figures look wrong after rows were changed or deleted by hand in the sheet.',
      '<b>Open sync report</b>: a text record of every call to the sheet. Copy it and send it when something does not save.',
      '<b>? Help</b>: this help.']) +
    tip('Two people can work at the same time: every save is written under a lock, so rows never overwrite each other.') },

  { id: 'install', app: 'all', title: 'Install as an app', short: 'Open the tools in their own window from the start menu or home screen.', body:
    '<p>Sync window → <b>Install as an app</b>. One app holds the dashboard and the entry tool.</p>' + list([
      '<b>Computer (Chrome / Edge)</b>: the install icon at the right of the address bar, or menu → Install.',
      '<b>Android</b>: Chrome menu ⋮ → Install app.',
      '<b>iPhone / iPad</b>: Safari → Share → Add to Home Screen.']) +
    tip('If Chrome shows "Review logo and name updates" or the IMS app opens inside another app\'s window: uninstall the IMS app once and install it again.') },

  { id: 'dates', app: 'all', title: 'Dates, numbers and units', short: 'DD-MM-YYYY everywhere; pieces and kg are never added together.', body:
    list(['Dates are always <b>DD-MM-YYYY</b> (04-12-2026). In date boxes you can also type 4.12.26 or 4/12/2026; it is turned into 04-12-2026.',
      'Items are counted in <b>pieces / rolls</b> (sheets, rolls, bags) or in <b>kg</b> (wire). Reports never add pieces and kg together.',
      'Quantities keep up to 3 decimals (wire kg). A cell format of "0" in the sheet shows 3324.3 as 3324 — the value is still 3324.3.']) },

  { id: 'words', app: 'all', title: 'Words used in the tools', short: 'WC, Lite, coiling, Usage, Transfer, Stock Correction, red / green level…', body:
    '<dl class="hd">' +
    '<dt>WH · BB2 · BB1</dt><dd>The three godowns. Branches (Jain EKM, Calicut, Kannur, Office) are other places: stock sent there leaves our stock.</dd>' +
    '<dt>WC roll</dt><dd>A weldmesh roll as it comes off the M-2 / M-3 machine at BB2, <i>without coiling</i> (e.g. <i>WC 17x17x2mmx5 lite</i>).</dd>' +
    '<dt>Coiling</dt><dd>The coiling machine turns WC rolls into the finished roll (e.g. <i>17x17x2mmx5 lite</i>): the finished roll comes in, the same number of WC rolls goes out.</dd>' +
    '<dt>Lite</dt><dd>Lite rolls use a thinner cross wire than line wire, so they are made from two wires. See ' + go('wire-split', 'Wire split') + '.</dd>' +
    '<dt>Production</dt><dd>STOCK IN type for what was made.</dd>' +
    '<dt>Usage</dt><dd>STOCK OUT type for raw material used in production (wire kg, WC rolls).</dd>' +
    '<dt>Sales</dt><dd>STOCK OUT type for goods that left to a customer.</dd>' +
    '<dt>Transfer Out / Transfer in</dt><dd>Stock moving between godowns. Between WH, BB2 and BB1 both rows are written; column F (Godown) holds the other godown.</dd>' +
    '<dt>Stock Correction</dt><dd>A row that sets the book right after a physical count (IN when the godown has more, OUT when it has less).</dd>' +
    '<dt>Red / green level</dt><dd>Reorder point and target stock of an item (Restock Order tab). Below red = restock; to order = green − stock.</dd>' +
    '<dt>Learned name</dt><dd>A name from a message or loading list that the tool has linked to the IMS product once; next time it is filled in by itself.</dd></dl>' },

  { id: 'trouble', app: 'all', title: 'When something goes wrong', short: 'Not connected, saves waiting, "deploy the sheet script", figures look wrong.', body:
    '<dl class="hd">' +
    '<dt>"Not connected" / Offline</dt><dd>Check the internet. Saves made meanwhile wait on this device and are sent later — do not save them twice.</dd>' +
    '<dt>Saves waiting for a long time</dt><dd>Press ⟳. If it still waits, open the sync window → Open sync report → Copy report and send it.</dd>' +
    '<dt>"Deploy Sheet Script vX"</dt><dd>The app is newer than the script in the sheet. In the tool sheet: Extensions → Apps Script → paste the new Code.gs → Save → Deploy → Manage deployments → ✎ → <b>New version</b> → Deploy. (Not "New deployment": that changes the address.)</dd>' +
    '<dt>A save was refused</dt><dd>The reason is shown in red under the save. Usually a name not in the product list or a godown not in the list. Fix and save again.</dd>' +
    '<dt>"Already saved"</dt><dd>The same production date or loading list file was saved before. Check Saves & undo before saving again.</dd>' +
    '<dt>Figures look wrong</dt><dd>Sync window → Read the whole sheet again. Then check the Dashboard → Data checks and Negative stock.</dd>' +
    '<dt>The app looks old</dt><dd>Press ⟳; the version in the sync window must match the latest one.</dd></dl>' },

  /* ===== ENTRY TOOL ===== */
  { id: 'e-daily', app: 'entry', title: 'The daily routine', short: 'The order of the day\'s entries.', body:
    steps(['<b>Production</b> — paste the previous day\'s production messages (BB1 day / night, BB2 day / night), type the chainlink / barbed wire lines from the photos, check, save, download the office Excel. ' + go('e-prod', 'Help'),
      '<b>Loading lists</b> — drop the day\'s loading list files; save them one by one. ' + go('e-load', 'Help'),
      '<b>Quick entry</b> — purchases, returns, small sales, corrections. ' + go('e-quick', 'Help'),
      '<b>Godown transfer</b> — stock moved between WH, BB2, BB1 or to / from a branch. ' + go('e-xfer', 'Help'),
      '<b>Saves & undo</b> — check that everything shows <i>All saved</i>; open <b>Details</b> of a save to cross-check it. ' + go('e-home', 'Help'),
      '<b>Copy to original sheet</b> — copy the day\'s new rows into the original IMS sheet. ' + go('e-copy', 'Help'),
      '<b>Sheet Check</b> — once in a while, confirm both sheets match. ' + go('c-overview', 'Help')]) +
    tip('Entries are made a day later (today\'s production is entered tomorrow), so always check the <b>date</b> box before saving.') },

  { id: 'e-home', app: 'entry', title: 'Saves & undo', short: 'What was saved, its details, and undo for the latest save.', body:
    '<p>The cards on top: saves still waiting, production and sales of today, number of products.</p>' +
    '<h4>Recent saves</h4><p>Every save of the tool: when, kind, the date of the entries and details (file name for loading lists, <i>BB1 → BB2, BB1 → WH</i> for transfers, types and godowns for quick entries).</p>' +
    '<h4>Details</h4><p><b>Details</b> lists the rows of that save as they are in the sheet now: sheet row, tab, date, product, qty, godown, type and other godown. The <b>Check</b> column marks a row in yellow when:</p>' +
    list(['the product is not in the product list;', 'the qty is missing, typed with text, or 0 or less;', 'the date is not the save\'s date;', 'the godown is not WH / BB2 / BB1;', 'the item\'s stock in that godown is now below 0.']) +
    '<p>It also warns when fewer rows are found than were saved (rows moved or deleted in the sheet by hand).</p>' +
    '<h4>Undo</h4><p>Only the latest save can be undone, and only while its rows are still the last rows of the sheet. Undo clears those rows; the save then shows <i>undone</i>.</p>' +
    tip('From the sync window, <b>Last saved</b> opens a save here directly with its details.') },
  { id: 'e-dup', app: 'entry', title: 'Double-entry check and closing safely', short: 'Before every save the rows are checked against the sheet; closing while saving asks first.', body:
    '<p>Every save (production, loading list, quick entry, transfer) is checked against the rows already in the sheet and the saves still being sent. It takes a fraction of a second. If something looks doubled, the rows are listed and the save waits for <b>Save anyway</b>.</p>' +
    '<dl class="hd">' +
    '<dt>Already in the sheet</dt><dd>The same date, item, quantity, godown and type (and the same other godown for a transfer) is already there — with its sheet row, or "still being sent". Usually the same list saved twice. Check the slip: if it is the same entry, do not save; if it really happened twice, press Save anyway.</dd>' +
    '<dt>Looks like a repeat</dt><dd>A transfer between WH, BB2 and BB1 with the same item, quantity and route as one up to 7 days before or after. Often an old transfer list entered again on a new date. Check the date on the slip.</dd>' +
    '<dt>Twice in this save</dt><dd>The same transfer line is in the list twice (pasted twice?). Delete one line, or Save anyway if both are real.</dd></dl>' +
    list(['<b>Sales</b> rows are only flagged when at least half of the save\'s Sales rows are already in the sheet (the same list again): two customers can buy the same item and quantity on one day.',
      'A production or loading file already saved is still caught first by its file and date ("Already saved").',
      'Rows typed straight into the sheet by hand are not checked here — Sheet Check › Sheet health lists them (Possible double entry, Transfer that looks repeated).']) +
    '<h4>Closing the tool while saving</h4><p>While a save is waiting or being sent, closing the tab or app makes the browser ask "Leave site?" first — press <b>Cancel</b> and wait for the sync window to show everything saved. If it is closed anyway, saves in the queue are kept in this browser and sent the next time the tool opens on this computer (never twice). The same goes for Item Master while it writes to the sheet.</p>' },

  { id: 'e-prod', app: 'entry', title: 'Production', short: 'Paste the day\'s messages → check → save → office Excel.', body:
    steps(['Copy all of the day\'s WhatsApp production messages (BB1 day, BB1 night, BB2 day, BB2 night) and paste them in box 1 in one go. Press <b>Read messages</b>. The green tags show which of the four messages were found.',
      'If the chainlink / barbed wire production came as photos, add one line each in box 2. ' + go('e-typed', 'Help'),
      'In box 3 check the <b>date</b> (the messages\' date is filled in).',
      'Confirm every name in yellow / red: pick the IMS product, or press <b>Accept all suggestions</b> when they are right. Confirmed names are remembered.',
      'Check the wire of each line (see below) and the checks list at the top of box 3.',
      'Press <b>Save</b>. Then <b>Download the Excel</b> for the office.']) +
    '<h4>What goes into stock</h4>' + list([
      '<b>BB1</b> items: into STOCK IN as Production at BB1, as written. Their wire (rolls × kg per roll) comes out as Usage.',
      '<b>BB2 M-2 / M-3</b> rolls: into stock as <b>WC</b> rolls. Their wire (rolls × kg per roll) comes out as Usage — for Lite rolls split over two wires, see ' + go('wire-split', 'Wire split') + '.',
      '<b>Coiling</b>: the coiled roll comes in; the same number of <b>WC</b> rolls goes out (coiling takes WC rolls only, or "No WC").',
      '<b>Repair</b> lines: optional, see ' + go('e-repair', 'Repair lines') + '.',
      'The <b>"Wire used"</b> lines in the messages are not used. Only the item weight decides the wire that comes out.']) +
    '<h4>The table</h4><p>From (godown · shift · team / machine) · name in the message · IMS product · qty · godown · stock now · wire used · wire kg. Use ✕ to leave a line out, ↺ to take it back.</p>' +
    '<p>Below it, <b>Wire and WC rolls used</b> shows each wire\'s usage, stock now and stock after the save (red when it goes below 0).</p>' +
    tip('Message formats the tool reads: ' + go('e-msg', 'Production message formats') + '.') },

  { id: 'e-msg', app: 'entry', title: 'Production message formats', short: 'What the tool can read in the WhatsApp messages.', body:
    '<p>Each message starts with a line containing the word <b>production</b> (Day production, *BB1 Night Production*, BB2 Day Production…). Dates like 30.11.26, 30-11-2026, 30/11/26 or 30-11-026 are read.</p>' +
    '<h4>BB1</h4>' + ex('Team 1\n42×42×4.8×5×12=78\nWt. 31.500\nTeam 2\nMs\n65×65×2mm×4×50=56\nWt. 14.300') +
    list(['<b>Team N</b> starts a team. <b>No Production</b> under a team is shown in the Excel as "No production".',
      'Item line: sizes, then <b>=</b> and the count (rolls / sheet / nos). The weight per piece on the next line (<b>Wt.</b> / <b>Wt-</b>) or on the same line.',
      '<b>Ms</b> on a line by itself: the lines under it are MS items ("Ms 65x65x2mmx4x50").',
      '"---", "Scrap 00", "Op Raju" lines are skipped.']) +
    '<h4>BB2</h4>' + ex('M2:\n2mm lite 5ft=15 Roll\n58kg\n2.mmx5ft =6roll normal\n(65.kg)\n\nCoiling\n2mm lite 4ft=11 Roll\n46.5kg') +
    list(['<b>M2 / M-2 / M3</b> starts a machine; "M-3 Off" marks it off.',
      'Roll line: wire mm, height ft, <b>=</b> and the rolls; <b>lite</b> or <b>normal</b> anywhere in it. "2mm lite 5ft", "2.mmx5ft", "2.2 lite 5ft" all work.',
      'Weight per roll on the next line (58kg or (65.kg)) or on the same line.',
      '<b>Coiling</b> heading: the rolls under it are coiled rolls (their weight is not needed).',
      '<b>Wire used</b> lines are read and ignored.']) +
    '<h4>Repair</h4>' + ex('Repair - 2 roll') + '<p>See ' + go('e-repair', 'Repair lines') + '.</p>' +
    tip('A line the tool cannot read is listed under <b>Check these lines</b> — fix it in the box and press Read messages again. Choices you already made are kept.') },

  { id: 'e-repair', app: 'entry', title: 'Repair lines', short: 'Repaired rolls: add to stock only when they were not counted before.', body:
    '<p>A line like <b>Repair - 2 roll</b> shows in box 3 with an empty product.</p>' + list([
      '<b>Leave it blank</b> when the repaired rolls were already in stock: the line is ignored.',
      '<b>Pick the item</b> (the chips are the items of the same team) when they are old rolls that were not counted in stock: they are added to STOCK IN as <b>Stock Correction</b> at that godown. They are not part of the production Excel.',
      'The qty can be changed; ✕ ignore takes the item off again.']) },

  { id: 'e-typed', app: 'entry', title: 'Chainlink and barbed wire from photos', short: 'Box 2 of Production: one line per item.', body:
    steps(['Press <b>+ Chainlink M1</b>, <b>+ Chainlink M2</b> or <b>+ Barbed wire</b>.', 'Choose day / night, type the name as it goes in the Excel, the rolls and the total kg.',
      'The wire is filled in for you and remembered for that name.',
      '<b>Wire kg used</b> starts as the total kg. Change it to the kg of wire <b>given from stock</b> that day — only that is taken out of stock. Clear it or type 0 when no new wire was given. A sum works too: 5.2+210.71-10.15.']) },

  { id: 'wire-split', app: 'entry', title: 'Wire split (Lite rolls)', short: 'Lite rolls are made from two wires: their kg comes off both, by %.', body:
    '<p>A Lite roll has line wires of one size and cross wires of another, so making it uses two wires. When an M-2 / M-3 Lite <b>WC</b> roll is saved in Production, its weight (rolls × kg per roll) is split over the two wires by the % in the <b>WIRE SPLIT</b> tab of the tool sheet.</p>' +
    '<table class="hsplit"><thead><tr><th>Item</th><th>Wire 1</th><th>Wire 2</th></tr></thead><tbody>' +
    '<tr><td>17x17x2mm Lite 3 ft</td><td>2mm 54.44%</td><td>1.8mm 45.56%</td></tr><tr><td>17x17x2mm Lite 4 ft</td><td>2mm 54.80%</td><td>1.8mm 45.20%</td></tr><tr><td>17x17x2mm Lite 5 ft</td><td>2mm 54.44%</td><td>1.8mm 45.56%</td></tr>' +
    '<tr><td>17x17x2.3mm Lite 3 ft</td><td>2mm 44.34%</td><td>2.2mm 55.66%</td></tr><tr><td>17x17x2.3mm Lite 4 ft</td><td>2mm 44.70%</td><td>2.2mm 55.30%</td></tr><tr><td>17x17x2.3mm Lite 5 ft</td><td>2mm 44.34%</td><td>2.2mm 55.66%</td></tr></tbody></table>' +
    '<p><b>Example:</b> 100 kg of 17x17x2.3mm Lite 5 ft → 44.34 kg off Gi Wire 2mm and 55.66 kg off Gi Wire 2.2mm.</p>' +
    '<h4>How it is worked out</h4>' + list([
      'Wire 1 = weight × its %, rounded to 2 decimals. Wire 2 = weight − wire 1, so the two always add up to the weight exactly.',
      'Normal (not Lite) 17x17x2mm rolls take 100% off 2mm, 17x17x2.3mm rolls 100% off 2.2mm — no split row needed.',
      'Only at production of WC rolls. Coiling takes WC rolls, and sales take the finished roll — no wire comes off there again.',
      'A row for "17x17x2mmx5 lite" also covers its WC roll "WC 17x17x2mmx5 lite".']) +
    '<h4>Where the % come from</h4><p>One 50 ft roll, 17 mm gap. Wire weight per foot: 2.2mm 9 g, 2mm 7 g, 1.8mm 6 g. Line wires per roll: 3 ft 51, 4 ft 69, 5 ft 85 (each 50 ft). Cross wires: 830 per roll (each as long as the height). Example 3 ft 2mm Lite: line 51 × 50 × 7 g = 17,850 g; cross 830 × 3 × 6 g = 14,940 g; 17,850 ÷ 32,790 = 54.44%.</p>' +
    '<h4>Changing it</h4>' + steps(['Entry tool → Settings → <b>Wire split</b>.', 'Change a %, a wire, or add a row with <b>+ Add row</b> (item and both wires must be in the product list).', 'The column "100 kg comes off as" shows the result. Press <b>Save to sheet</b> — every PC uses it from then on.']) +
    tip('If a wire goes below 0 after the save, the Production checks say so before you save, Details marks it after, and it shows in Dashboard → Negative stock like any other item.') },

  { id: 'e-load', app: 'entry', title: 'Loading list', short: 'Drop the loading list files; each item goes out of stock as Sales.', body:
    steps(['Drop one or more loading list <b>.xlsx</b> files on the box (or click it to choose). The first list shows below; the others wait as pills under the box.',
      'Check the <b>date</b> (taken from the list title or file name).',
      'Confirm the names in yellow / red (<b>Accept all suggested names</b> when they are right). Confirmed names are remembered with their godown and Nos / Total choice.',
      'Check <b>Gone from</b> (WH / BB2 / BB1) for each row, or set every row at once. The stock left in each godown is shown.',
      'Press <b>Save … rows to STOCK OUT</b>. The next waiting list opens by itself.']) +
    '<h4>Good to know</h4>' + list([
      '<b>Use: Nos / Total</b> — pieces (Nos column) or kg (Total column) of the list; wire is usually Total.',
      '<b>Split</b> — one list line over two godowns when one godown does not have enough.',
      '<b>+ Add a line</b> — an item that is not in the file.',
      'A party that is one of our branches (Jain EKM, Calicut, Kannur, Office) is saved as <b>Transfer Out</b> to that branch, not as Sales.',
      '<b>Show</b> on a waiting pill opens that list now; ✕ removes it. <b>Clear</b> (press twice) drops the list on view; the next one opens.',
      'Lists and your edits stay on this device until saved or cleared — even after closing the tool.',
      'A party is a row with no Nos and no weight (a Total of 0 from a dragged formula is fine). "Delivery - …" lines under a party are skipped.',
      'The same file cannot be saved twice (the sheet checks the file name and date).']) },

  { id: 'e-quick', app: 'entry', title: 'Quick entry', short: 'Purchases, returns, small sales, usage, corrections.', body:
    steps(['Paste lines like ' + k('1x1x12x5 4mm 20') + ' or ' + k('Gi Wire 2.5mm - 300 kg') + ' — the last number on a line is the quantity — or add rows one by one.',
      'Pick the type (Purchase, Return, Production, Stock Correction, Opening balance go IN; Sales, Usage, Stock Correction go OUT) and the godown.',
      'Check the date and press Save.']) +
    tip('For stock moving between godowns use ' + go('e-xfer', 'Godown transfer') + ', not two quick entries.') },

  { id: 'e-xfer', app: 'entry', title: 'Godown transfer', short: 'One line writes both sides of a transfer.', body:
    steps(['Choose <b>From</b> and <b>To</b> at the top (they apply to new rows; each row can be changed).', 'Paste the transfer message or add rows: item and qty.', 'Check the date and Save.']) +
    list(['Between WH, BB2 and BB1 one line writes two rows: STOCK OUT (Transfer Out) at From and STOCK IN (Transfer in) at To, each with the other godown in column F.',
      'To a branch (Jain EKM, Calicut, Kannur, Office) only the STOCK OUT is written; from a branch only the STOCK IN.',
      'In Saves & undo a transfer shows as "BB1 → BB2, BB1 → WH".']) },

  { id: 'e-count', app: 'entry', title: 'Stock count', short: 'Physical count of a godown, compared with the book; corrections after checking.', body:
    steps(['Choose the godown (or <b>All</b>: WH, BB2 and BB1 each checked on their own) and the <b>count date</b>.',
      'Type what is physically there. Leave an item empty if it was not counted; type 0 if there is none.',
      '<b>Stock at count</b> = the sheet\'s stock at the start of the count date + that day\'s entries you tick as made <i>before</i> the count (open <b>That day</b>). Entries are made a day later, so check after that day\'s entries are in.',
      'For each difference open <b>Correction · why</b>: it shows the correction entry and any entry that may explain the difference (made after the count, wrong date, wrong godown, a similar name, stock below 0).',
      'Press <b>Save count</b>. The count is kept on this device until then.']) +
    '<h4>Corrections</h4>' + list([
      '<b>Make correction</b> saves one <b>Stock Correction</b> row per item, dated on its count date: into STOCK IN when the godown has more than the book, into STOCK OUT when it has less.',
      'Check <b>Why</b> first: if a wrong entry explains the difference, fix that entry instead.',
      '<b>Ignore</b> keeps the count but makes no correction.',
      'Then copy the corrections with ' + go('e-copy', 'Copy to original sheet') + '.']) },

  { id: 'e-copy', app: 'entry', title: 'Copy to original sheet', short: 'Today\'s new rows, ready to paste into the original IMS sheet.', body:
    steps(['Open the page: it lists everything written today in the tool sheet — by the tool or typed in the sheet itself — per tab, in the order to paste them: HELPER SHEET first (new products), then STOCK IN, then STOCK OUT.',
      'Press <b>Copy</b> on a tab.', 'Open the same tab in the original IMS sheet, click column A of the first empty row and press ' + k('Ctrl+V') + '.',
      'Copied rows turn faded so you know they are done (they can be copied again).', '<b>Open tool sheet</b> (next to Open original sheet) opens the tool\'s own sheet, to compare a row.', 'While the day is read, a turning arrow shows how many seconds it has taken (usually a few). If it goes past about 30 s, check the internet and press <b>Show</b> again.']) +
    list(['<b>Changed today in rows that were already there</b>: do not paste these at the end — find the same row in the original and change it by hand.',
      'Rows from the last 7 days that were never copied on this device are shown too, so nothing is missed.']) },

  { id: 'e-set', app: 'entry', title: 'Settings', short: 'Look, login, production message settings, wire split, sync report, category order.', body:
    list(['<b>Look</b>: colour of all three tools (saved for everyone). Light / dark is the ◐ button at the top.',
      '<b>Login and connection</b>: who is logged in, the sheet script address (change only when the script got a new deployment), Log out.',
      '<b>Production messages</b>: BB2 wire size in the message → size in the Excel name (2=1.95, 2.2=2.15); BB1 teams always listed as "off"; the first night team number; the BB2 team names.',
      '<b>Wire split</b>: see ' + go('wire-split', 'Wire split') + '.',
      '<b>Sync report</b>: copy it when something does not save.',
      '<b>Category order</b>: the order of categories in lists and reports (drag, then Save order).']) },

  { id: 'e-names', app: 'entry', title: 'Names, tags and new products', short: 'How names are matched and remembered.', body:
    '<dl class="hd"><dt>✓ same name / ✓ learned / ✓ item finder</dt><dd>Matched for sure.</dd><dt>check</dt><dd>A suggestion — confirm it or pick another.</dd><dt>pick name</dt><dd>No match: type to search, or click a suggestion.</dd><dt>+ New product</dt><dd>Adds the item to the HELPER SHEET (category and name), when it really is new.</dd></dl>' +
    '<p>Other names of an item can also be typed in the <b>Varient and item finder</b> tab of the tool sheet (one row per product, names separated by ";").</p>' },

  /* ===== DASHBOARD ===== */
  { id: 'd-overview', app: 'dash', title: 'Dashboard', short: 'The day\'s picture: top movers first, everything else folds open.', body:
    list(['<b>Top movers</b>: the best sellers, with their stock and status.',
      '<b>Needs attention</b>: low stock (below red level), changes since yesterday (went negative, dropped below red) and negative stock.',
      '<b>Today at a glance</b>: sales and production in pieces and in kg, and wire used in production.',
      '<b>Sales and production — last 30 days</b> and <b>Stock by category</b> (pieces and kg kept apart).',
      'Click a section title to fold it open; click an item name to open its <b>item card</b>. ' + k('F1') + ' on a report opens its help; ⟳ gets the latest figures.']) },
  { id: 'd-stock', app: 'dash', title: 'Current stock and the item card', short: 'WH, BB2, BB1 and total of every item; click one for its card.', body:
    list(['The dashboard opens on this page (first in the menu); <b>Dashboard</b> is right below it.', 'Search, sort and filter by category, status and godown. <b>Download for Excel</b> gives the list as a file.',
      'Status: <b>Low</b> (below red level), <b>In stock</b>, <b>Excess</b> (above green), <b>Negative</b>, or blank when no level is set.',
      'On a phone each item is two lines; <b>More</b> shows sold in 30 days and days left.',
      '<b>Item card</b>: stock per godown, status and levels, sold in 30 days, days left, item turns, lowest / highest stock, the stock chart and the last movements.']) },
  { id: 'd-reports', app: 'dash', title: 'Sales and stock reports', short: 'Top movers, slow & dead stock, restock list, stock movement, month-end.', body:
    '<dl class="hd"><dt>Top movers</dt><dd>Best sellers in the period — Sales only; pieces and kg kept apart.</dd>' +
    '<dt>Slow & dead stock</dt><dd>Items with stock that are not selling.</dd>' +
    '<dt>Restock list</dt><dd>Items below their red level; "To order / make" brings them up to green.</dd>' +
    '<dt>Stock movement</dt><dd>Every entry per item for the period you pick, with stock after each entry. Newest on top: closing stock first, then the entries from newest to oldest, opening stock at the bottom. It stops at the "Entries up to" date; Current stock also counts rows entered after it (a day not finished yet), so the two can differ until that day is complete.</dd>' +
    '<dt>Month-end report</dt><dd>Opening, in, out and closing per category for a month.</dd></dl>' },
  { id: 'd-xfer', app: 'dash', title: 'Transfers report', short: 'Transfers between godowns and branches, and the ones not matched.', body:
    list(['Every transfer with From, To, Out and In.', '<b>Not matched</b>: one side is missing (a Transfer Out without its Transfer in, or the other way round) or the qty differs — enter the missing side.', 'Checked from 05-11-2026, the date the Godown column started.']) },
  { id: 'd-neg', app: 'dash', title: 'Negative stock', short: 'Items that went below zero, how, and whether they came back.', body:
    list(['Kept off the dashboard on purpose; open it from the menu.', 'Click an item to see the entries that took it below zero and when it came back.',
      '<b>Total below zero</b>: an IN entry is missing or an OUT is too big.', '<b>One godown negative, total fine</b>: usually an entry at the wrong godown or a transfer not entered.',
      'Stock is checked at the end of each day, so an OUT and an IN on the same day do not count as negative.', 'Wires used in production (also the two wires of Lite rolls) show here like any other item.']) },
  { id: 'd-prod', app: 'dash', title: 'Production reports', short: 'Production report and Production vs sales.', body:
    list(['<b>Production report</b>: what was made, by day, godown and item.', '<b>Production vs sales</b>: what to make more of (selling faster than made) and what to slow down.']) },
  { id: 'd-wire', app: 'dash', title: 'Wire usage & reorder', short: 'Wire used, wire stock, days left and wire to order.', body:
    list(['Wire used in production (Usage rows), stock now and how many days it lasts.', '<b>Wire to order for low items</b>: items below their green level × average weight, grouped by the wire they are made from.',
      'Lite rolls are counted on both their wires (see ' + go('wire-split', 'Wire split') + ').']) },
  { id: 'd-turns', app: 'dash', title: 'Inventory turns and item turns', short: 'How fast stock is sold and replaced in a year.', body:
    '<p><b>Inventory turns</b> = how many times the stock in the godowns is sold (or used) and replaced in a year. <b>12×</b> a year: the shelf empties and is refilled about once a month, so about 30 days of stock is held; <b>4×</b>: about 90 days. Higher turns = goods move faster and less money is stuck in stock; low-turn categories are where reorder levels can come down.</p>' +
    '<p><b>How it is worked out</b>: goods out ÷ average stock, for the period shown and scaled to a full year. Everything is counted in kg so sheets, rolls and wire can be added. Finished goods: sales minus returns. Raw material (Gi, Tata, Supreme wire): sales plus wire used in production.</p>' +
    '<p><b>Item turns</b>: the same per item. 12× = the stock lasts about a month; 2× = about 6 months. Only the "Turns / year" column is turns; the other columns are quantities. <b>Made to order</b> = sold, but on average less than 2 kept in stock, so a turns figure would mislead. <b>Check: negative stock</b> = fix the entries first.</p>' },
  { id: 'd-checks', app: 'dash', title: 'Data checks', short: 'Things that make the figures less accurate — aim for 0.', body:
    '<p>Each line counts something that makes the reports less accurate. Click a line to see the items or entries, fix them in the entry tool or the sheet, and aim for 0.</p>' +
    list(['<b>Names in STOCK IN / OUT not in CURRENT STOCK</b>: rows that are not counted at all — correct the product name.',
      '<b>Items with negative total stock</b>: an IN is missing or an OUT is too big. See ' + go('d-neg', 'Negative stock') + '.',
      '<b>Transfers not matched</b>: one side of a transfer is missing. See ' + go('d-xfer', 'Transfers') + '.',
      '<b>Transfer out minus transfer in</b> per godown: should be 0 between WH, BB2 and BB1.',
      '<b>Finished goods with stock but no sales</b> and <b>piece items with no average weight</b> (kg figures leave them out).']) },

  /* ===== SHEET CHECK ===== */
  { id: 'c-overview', app: 'check', title: 'Sheet Check', short: 'Are the original IMS sheet and the tool sheet the same?', body:
    '<h4>Quick check (no downloads)</h4>' + steps(['Press <b>CURRENT STOCK ↗</b>, <b>STOCK IN ↗</b> or <b>STOCK OUT ↗</b> to open that tab of the original sheet.', 'Click the box at the very top-left of that sheet (select all) → ' + k('Ctrl+C') + '.', 'Click the box in Sheet Check → ' + k('Ctrl+V') + '. It works out which tab it is and compares it with the same tab of the tool sheet at once.']) +
    list(['<b>CURRENT STOCK</b>: <b>Match</b>, or the products / godowns that differ.',
      '<b>STOCK IN / STOCK OUT</b>: every entry is matched, like the full check (15,000 rows take a second): Missing in Original, Qty differs, Name differs and so on, with the row numbers of both sheets. Click a kind to see only those; <b>Copy rows for Original</b> gives the missing rows ready to paste.',
      'If it guesses the tab wrong, press <b>Compare as STOCK IN</b> / <b>STOCK OUT</b>.',
      '<b>Check entries from</b> (below, under Full check) also limits the quick check to entries from that date.',
      'Copy from row 1 (select all does that), so the row numbers are right. A quantity the original shows rounded (3324 for 3324.3) is compared as shown — the full check reads the real number.']) +
    '<h4>Full check (when the quick check shows differences)</h4>' + steps(['Download both Google Sheets as Excel: File → Download → Microsoft Excel (.xlsx).', 'Drop both files on the page (both at once is fine; it works out which is which). Nothing is uploaded — the files are read on this computer only.', 'Read the <b>Summary</b> and follow <b>What to do</b>.']) +
    tip('Sheet Check is for staff admins and opens from the entry tool (side menu → Sheet check).') },
  { id: 'c-results', app: 'check', title: 'Reading the results', short: 'Summary, Stock In / Out differences, Current Stock, Helper Sheet, paste-ready rows.', body:
    list(['<b>Summary</b>: match or not, the last entry date of each sheet, and a numbered <b>What to do</b> list. <b>Copy report</b> gives it as text.',
      '<b>Differences by date</b>: click a date to see its rows.',
      '<b>Stock In / Stock Out</b>: each row is one entry that is not the same in both sheets. <b>O</b> = Original, <b>C</b> = Entry copy; the row number is the sheet row, so you can find it.',
      '<b>Paste-ready rows</b>: entries only in one sheet, in the other sheet\'s column order (date DD-MM-YYYY). Check them, then paste.',
      '<b>Current Stock</b>: stock per godown, Original − Entry copy, and which entry differences explain it.',
      '<b>Helper Sheet</b>: products only in one sheet, or with a different category.']) +
    '<h4>The kinds of difference, and what to do</h4><p>"Copy" / "Entry copy" / "tool sheet" all mean the sheet the entry tool writes to. The <b>last entry date</b> of each sheet decides between "missing" and "not … yet".</p>' +
    '<dl class="hd">' +
    '<dt>Missing in copy</dt><dd>In the original, not in the tool sheet, dated on or before the tool sheet\'s last entry — so it should be there. Usually typed straight into the original. Add it to the tool sheet (Copy rows for tool sheet), or remove it from the original if it was a mistake.</dd>' +
    '<dt>Missing in Original</dt><dd>In the tool sheet, not in the original, dated on or before the original\'s last entry — the original is filled up to that day, so it was skipped while copying (or entered by mistake in the tool). <b>Check these first</b>, then add to the original or remove from the tool sheet.</dd>' +
    '<dt>Not in copy yet</dt><dd>In the original only, dated after the tool sheet\'s last entry: newer than anything in the tool sheet. Normal if the original was filled first; add them to the tool sheet.</dd>' +
    '<dt>Not in Original yet</dt><dd>In the tool sheet only, dated after the original\'s last entry: just not pasted yet. Normal — paste them from <b>Copy to original sheet</b> in the entry tool and they go away.</dd>' +
    '<dt>Name differs / Spelling differs</dt><dd>Same date, qty, godown and type, but another product name (or only capitals / spaces differ). Decide which name is right and fix the other sheet.</dd>' +
    '<dt>Qty / Godown / Type / Date differs</dt><dd>The same entry with one thing different (a date up to 7 days apart, or day and month swapped). Check the paper / message and correct the wrong sheet.</dd></dl>' +
    tip('<b>Copy rows for Original</b> copies both "Missing in Original" and "Not in Original yet" together. To check the real misses first, click the <b>Missing in Original</b> button to see only those.') },
  { id: 'c-health', app: 'check', title: 'Sheet health', short: 'Problems inside one sheet that make Current Stock wrong.', body:
    list(['<b>Not counted</b> (red): rows Current Stock leaves out — e.g. a product name not in the HELPER SHEET, a godown that is not WH / BB2 / BB1, a quantity typed as text, or decimals hidden by a "0" cell format.',
      '<b>Check</b> (amber): counted, but they look wrong (negative or odd quantities, transfers without a godown…).',
      '<b>Possible double entry (same day)</b>: rows with the same date, product, qty, godown and type (Sales left out), newest first. A day and a night shift can produce the same — check the slip, and delete the extra row in both sheets if it was entered twice.',
      '<b>Transfer that looks repeated</b>: a WH / BB2 / BB1 transfer with the same product, qty and route as one up to 7 days earlier — often an old list typed again on a new date (its Transfer in is then usually missing too).',
      'Set <b>Check entries from</b> to a recent date to see only new problems, not old history.',
      'An <i>Opening balance</i> of 0 is not a problem and is not listed.',
      'Switch between Original and Entry copy with the two buttons.']) }
  ];
  const BY = new Map(T.map(t => [t.id, t]));
  const ORDER = { entry: ['entry', 'all', 'items', 'dash', 'check'], dash: ['dash', 'all', 'items', 'entry', 'check'], check: ['check', 'all', 'items', 'entry', 'dash'], items: ['items', 'all', 'entry', 'dash', 'check'] };

  // ───────────────────────── pane ─────────────────────────
  const CSS = `
#imsHelp{position:fixed;inset:0;z-index:2147483000;display:none}
#imsHelp.on{display:block}
#imsHelp .hb{position:absolute;inset:0;background:rgba(5,15,14,.28)}
#imsHelp .hp{position:absolute;top:0;right:0;bottom:0;width:min(860px,100%);display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#0b191d);
  box-shadow:-18px 0 50px rgba(0,0,0,.22);border-left:1px solid var(--line,#d7e6e3);font:14px/1.55 inherit;font-family:inherit}
#imsHelp .hh{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,#d7e6e3)}
#imsHelp .hh b{font-size:16px;color:var(--brand,var(--teal,#1f8a83));white-space:nowrap}
#imsHelp .hh input{flex:1;min-width:0;padding:8px 12px;border:1px solid var(--line,#cfe2de);border-radius:10px;font:inherit;background:var(--bg,#fff);color:inherit}
#imsHelp .hh button{border:1px solid var(--line,#cfe2de);background:var(--card,#fff);color:inherit;border-radius:10px;padding:7px 11px;font:inherit;cursor:pointer;white-space:nowrap}
#imsHelp .hh button:hover{background:var(--soft,var(--teal-soft,#e6f4f2))}
#imsHelp .hm{flex:1;display:grid;grid-template-columns:270px 1fr;min-height:0}
#imsHelp .hl{overflow:auto;border-right:1px solid var(--line,#d7e6e3);padding:8px 8px 20px;background:var(--bg,transparent)}
#imsHelp .hl h5{margin:12px 8px 4px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted,#5b6f6c)}
#imsHelp .hl button{display:block;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;padding:7px 10px;border-radius:9px;cursor:pointer}
#imsHelp .hl button small{display:block;color:var(--muted,#5b6f6c);font-size:12px;line-height:1.35}
#imsHelp .hl button:hover{background:var(--soft,var(--teal-soft,#e6f4f2))}
#imsHelp .hl button.on{background:var(--brand,var(--teal,#1f8a83));color:#fff}
#imsHelp .hl button.on small{color:rgba(255,255,255,.85)}
#imsHelp .hc{overflow:auto;padding:18px 24px 40px}
#imsHelp .hc h2{margin:0 0 2px;font-size:21px;color:var(--v-head,var(--brand,var(--teal,#1f8a83)))}
#imsHelp .hc .hsh{margin:0 0 14px;color:var(--muted,#5b6f6c)}
#imsHelp .hc h4{margin:18px 0 6px;font-size:15px;color:var(--v-head,var(--brand,var(--teal,#1f8a83)))}
#imsHelp .hc p{margin:8px 0}
#imsHelp .hc ul,#imsHelp .hc ol{margin:6px 0 10px;padding-left:22px}
#imsHelp .hc li{margin:4px 0}
#imsHelp .hc a{color:var(--brand,var(--teal,#1f8a83));font-weight:600}
#imsHelp kbd{display:inline-block;padding:0 6px;border:1px solid var(--line,#cfe2de);border-bottom-width:2px;border-radius:6px;font:12.5px ui-monospace,Consolas,monospace;background:var(--bg,#f7fbfa)}
#imsHelp .hx{background:var(--bg,#f4f9f8);border:1px solid var(--line,#d7e6e3);border-radius:10px;padding:10px 12px;font:12.5px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;margin:6px 0}
#imsHelp .ht{margin:14px 0 4px;padding:10px 12px;border-radius:10px;background:var(--soft,var(--teal-soft,#e6f4f2));font-size:13.5px}
#imsHelp .hd dt{font-weight:700;margin-top:10px}
#imsHelp .hd dd{margin:2px 0 0 0}
#imsHelp .hsplit{border-collapse:collapse;margin:8px 0;font-size:13px}
#imsHelp .hsplit th,#imsHelp .hsplit td{border:1px solid var(--line,#d7e6e3);padding:5px 10px;text-align:left}
#imsHelp .hf{padding:8px 14px;border-top:1px solid var(--line,#d7e6e3);font-size:12px;color:var(--muted,#5b6f6c);display:flex;gap:12px;justify-content:space-between}
#imsHelp mark{background:#ffe58f;color:inherit;border-radius:3px}
@media (max-width:720px){
  #imsHelp .hm{grid-template-columns:1fr}
  #imsHelp .hl{border-right:0}
  #imsHelp.read .hl{display:none}
  #imsHelp:not(.read) .hc{display:none}
  #imsHelp .hh b{display:none}
  #imsHelp .hc{padding:14px 16px 40px}
}
@media (min-width:721px){ #imsHelp .hback{display:none} }
`;
  let el = null, cur = null, hist = [], q = '';
  const app = () => window.IMS_HELP_APP || 'entry';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');

  function build() {
    if (el) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement('div'); el.id = 'imsHelp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Help');
    el.innerHTML = '<div class="hb" data-hclose></div><div class="hp"><div class="hh"><button type="button" class="hback" title="All topics">‹ Topics</button><b>Help</b>' +
      '<input type="search" placeholder="Search the help…" aria-label="Search the help"><button type="button" data-hclose title="Close (Esc)">✕ Close</button></div>' +
      '<div class="hm"><nav class="hl" aria-label="Help topics"></nav><article class="hc" tabindex="-1"></article></div>' +
      '<div class="hf"><span>' + k('F1') + ' help · ' + k('Esc') + ' back to your work</span><span>Help v' + HELP_VERSION + '</span></div></div>';
    document.body.appendChild(el);
    el.addEventListener('click', e => {
      if (e.target.closest('[data-hclose]')) { close(); return; }
      const t = e.target.closest('[data-ht]'); if (t) { show(t.dataset.ht, true); return; }
      const a = e.target.closest('[data-help]'); if (a) { e.preventDefault(); show(a.dataset.help, true); return; }
      if (e.target.closest('.hback')) { el.classList.remove('read'); }
    });
    el.querySelector('.hh input').addEventListener('input', e => { q = e.target.value.trim(); renderList(); if (q) { const f = matches()[0]; if (f && innerWidth > 720) show(f.id, false); } });
    el.querySelector('.hh input').addEventListener('keydown', e => { if (e.key === 'Enter') { const f = matches()[0]; if (f) show(f.id, true); } });
  }
  function matches() {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const ord = ORDER[app()] || ORDER.entry;
    const all = T.slice().sort((a, b) => ord.indexOf(a.app) - ord.indexOf(b.app));
    if (!words.length) return all;
    return all.map(t => { const ti = (t.title + ' ' + t.short).toLowerCase(), bo = plain(t.body).toLowerCase(); let sc = 0;
      for (const w of words) { if (ti.includes(w)) sc += 5; else if (bo.includes(w)) sc += 1; else return null; } return { t, sc }; })
      .filter(Boolean).sort((a, b) => b.sc - a.sc).map(x => x.t);
  }
  function renderList() {
    const m = matches(), ord = ORDER[app()] || ORDER.entry; let h = '';
    if (q) h = '<h5>' + m.length + ' found</h5>' + m.map(btn).join('');
    else ord.forEach(a => { const g = m.filter(t => t.app === a); if (g.length) h += '<h5>' + APPS[a] + '</h5>' + g.map(btn).join(''); });
    el.querySelector('.hl').innerHTML = h || '<p style="padding:10px" class="muted">Nothing found. Try another word.</p>';
  }
  const btn = t => '<button type="button" data-ht="' + t.id + '"' + (cur === t.id ? ' class="on"' : '') + '>' + esc(t.title) + '<small>' + esc(t.short) + '</small></button>';
  function mark(html) {
    const words = q.toLowerCase().split(/\s+/).filter(w => w.length > 2); if (!words.length) return html;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return html.split(/(<[^>]+>)/).map(p => p.startsWith('<') ? p : p.replace(re, '<mark>$1</mark>')).join('');
  }
  function show(id, push) {
    const t = BY.get(id) || BY.get('start');
    if (push && cur && cur !== t.id) hist.push(cur);
    cur = t.id;
    const c = el.querySelector('.hc');
    c.innerHTML = '<h2>' + esc(t.title) + '</h2><p class="hsh">' + esc(t.short) + '</p>' + mark(t.body) +
      '<p style="margin-top:22px" class="hsh">' + (hist.length ? '<a href="#" data-help="' + hist[hist.length - 1] + '">‹ Back</a> · ' : '') + '<a href="#" data-help="start">Start here</a> · <a href="#" data-help="trouble">When something goes wrong</a></p>';
    c.scrollTop = 0; el.classList.add('read'); renderList();
    const on = el.querySelector('.hl button.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  let lastFocus = null;
  function open(id) {
    build();
    const ctx = typeof window.IMS_HELP_CONTEXT === 'function' ? window.IMS_HELP_CONTEXT() : null;
    lastFocus = document.activeElement;
    el.classList.add('on'); hist = []; q = ''; el.querySelector('.hh input').value = '';
    show(id || ctx || cur || 'start', false);
    if (innerWidth > 720) el.querySelector('.hc').focus({ preventScroll: true });
  }
  function close() { if (!el || !el.classList.contains('on')) return; el.classList.remove('on'); try { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  const isOpen = () => !!(el && el.classList.contains('on'));

  document.addEventListener('keydown', e => {
    if (e.key === 'F1') { e.preventDefault(); isOpen() ? close() : open(); return; }
    if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); if (q) { q = ''; el.querySelector('.hh input').value = ''; renderList(); } else close(); }
  }, true);
  // links in the apps: <a data-help="topic">, buttons with id apHelp / scHelp
  document.addEventListener('click', e => {
    if (el && el.contains(e.target)) return;
    const a = e.target.closest('[data-help], #apHelp, #scHelp'); if (!a) return;
    e.preventDefault();
    if (a.id === 'apHelp' && typeof window.apToggle === 'function') try { window.apToggle(false); } catch (x) {}
    open(a.dataset.help || null);
  });
  window.addEventListener('help', e => e.preventDefault());   // old IE / Edge F1

  window.IMSHelp = { open, close, isOpen, version: HELP_VERSION, topics: T };
})();
