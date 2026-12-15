# Class results sheet

When a child joins a class (by opening the teacher's link `#join-<class>`), the site sends
their answers, lesson results and mock test results to one Google Sheet. This file says how
to set that sheet up. It takes about five minutes and is done once.

## Set it up

1. Open the sheet **Deep Maths · Class results** in Google Drive.
2. Click **Extensions → Apps Script**. A new tab opens with a file called `Code.gs`.
3. Delete what is in `Code.gs`, paste everything from `worker/class-sheet.gs`, and press
   **Save** (the disk icon).
4. In the bar at the top, choose the function **setup** and press **Run**.
   Google asks for permission the first time: choose your account, then
   **Advanced → Go to (unsafe) → Allow**. It says "unsafe" only because the script is yours
   and not reviewed by Google. The sheet now has the tabs *Class view*, *Child detail*,
   *Answers*, *Lessons* and *Mock results*.
5. Press **Deploy → New deployment**. Click the gear next to "Select type" and choose
   **Web app**. Set:
   - Description: `Deep Maths results`
   - Execute as: **Me**
   - Who has access: **Anyone**
   Press **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
6. Put that address in `config.js`:
   ```js
   window.CLASS_CONFIG={ endpoint:'https://script.google.com/macros/s/…/exec' };
   ```

"Anyone" lets children's devices send rows without a Google login. It does not let anyone
read the sheet: only people you share the sheet with can see it.

## Check it

Open the site's **Teacher view → Make a class link → Send a test row**. A row named
**TEST** appears in the *Lessons* tab within a few seconds.

## Changing the script later

Paste the new code, save, then **Deploy → Manage deployments → ✏️ → Version: New version →
Deploy**. The web address stays the same.

## Email after each mock

`EMAIL_ME_AFTER_EACH_MOCK = true` at the top of the script sends the sheet's owner a short
email when a child finishes a mock test. Google allows about 100 such emails a day on a
personal account. Set it to `false` to stop them.
