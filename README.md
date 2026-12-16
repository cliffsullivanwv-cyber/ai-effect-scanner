# The AI Trail Game: Card Scanner

A Plickers-style response system for The AI Trail Game. Students hold up a printed card with their judgment on top. One phone scans the room, and the classroom screen shows who has answered and then how the class split.

| Page | Where it runs | What it does |
|---|---|---|
| `index.html` | Anywhere | Home page with links and how-to |
| `cards.html` | Any computer | Prints numbered cards (up to 100) |
| `display.html` | Classroom screen | Scenario, who has answered, the reveal |
| `scan.html` | Teacher phone | Camera scanner and round controls |

## How the cards work

Each card has a square code in the middle and three labels around it:

- **Top edge:** Take the Trail
- **Right edge:** Approach with Caution
- **Bottom edge:** Risky Terrain
- **Left edge:** blank. Holding it up this way means "not answering" and the scanner ignores it.

Whatever edge is at the top when the card is raised is the answer. Card numbers are printed in two corners, so give each student the same number every time.

## 1. Put it on GitHub Pages

1. Upload every file and the `lib` folder to your repo, keeping the folder structure.
2. In the repo, go to **Settings → Pages**, set the source to your main branch, and save.
3. Open `https://<your-username>.github.io/<repo-name>/`.

The camera only works over https, which GitHub Pages provides.

## 2. Scenarios

`scenarios.js` already holds the 24 scenario cards from the printed deck, in deck order. To add or change one, edit that file:

```js
{ text: "The scenario students will discuss." },
```

A `title` is optional (`{ title: "Short title", text: "..." }`). Commit the file and the site updates in a minute or two.

## 3. Turn on live sync (phone → classroom screen)

Until this is done, the scanner and display must run in the **same browser** (for example, a laptop webcam with the display on the projector). To scan with your phone, set up a free Firebase Realtime Database once:

1. Go to the Firebase console and **Add project**. Analytics can be turned off.
2. In the left menu, open **Build → Realtime Database → Create database**. Pick a US location and start in **locked mode**.
3. On the database's **Rules** tab, replace everything with the block below and click **Publish**:

   ```json
   {
     "rules": {
       "rooms": {
         "$room": {
           ".read": true,
           ".write": true,
           ".validate": "$room.matches(/^[A-Z0-9]{1,12}$/)"
         }
       }
     }
   }
   ```

4. Open **Project settings** (gear icon) → **General** → **Your apps** → the web icon `</>`. Register an app (no hosting needed).
5. Copy the `firebaseConfig` values into `firebase-config.js`, replacing `null`. Make sure `databaseURL` is included.
6. Commit. The home page will say "Live mode is on."

**What gets stored:** only the room code, card numbers, and each card's choice. No student names or other personal data are stored. Anyone with a room code could view or change that room, so use a fresh code for each class. Old rooms can be deleted in the Realtime Database's **Data** tab.

## 4. Running a round (iPhone scans, PC displays)

1. On the PC, open the site and click **Open the display**. It shows a QR code and a room code.
2. On the iPhone, open the **Camera** app, point it at the QR code, and tap the link that pops up. The scanner opens already in the right room.
3. Set the number of cards in use and tap **Start camera**. The QR code closes on the PC once the phone joins. Press **P** or click **Phone** on the PC to show it again.
4. Students discuss, turn their card to their judgment, and hold it up.
5. Sweep the phone slowly across the room. Cards turn solid on the phone once captured, and the matching number lights up on the PC, without showing the choice.
6. Tap **Reveal results** on the phone (or press **R** or the space bar on the PC).
7. Use **›** on the phone or the right arrow key on the PC for the next scenario.

The PC keeps the same room code until you click **New room**, so a refresh doesn't break the connection.

A student who changes their mind can turn their card and be rescanned; the latest scan counts. **Clear this round** wipes the current scenario's responses.

## Tips for reliable scanning

- Print at 100% / actual size on matte cardstock. One card per page reads from farther away.
- Ask students to hold cards flat and still, with fingers off the code.
- Back-of-room cards read best when the phone is held steady for a second rather than swept quickly.
- Screen glare or backlighting from windows makes codes harder to read.

## The free app (iPhone, Android, computers)

The site installs as an app straight from aitrailgame.com, with no app store:

- **iPhone/iPad:** open the site in Safari → Share → **Add to Home Screen**.
- **Android:** open the site in Chrome → ⋮ menu → **Install app**.
- **Computer:** Chrome or Edge → install icon in the address bar.

The home page shows the right steps for each device. Installed, it opens full screen with Gus's icon, and every page opens offline (live sync between phone and screen still needs the internet).

Files: `manifest.webmanifest` (name, icon, colors), `sw.js` (offline copies), `lib/app.js` (install box), icons in `img/`. Pages and scenarios update automatically when online. If you replace a picture or font, change `VERSION` at the top of `sw.js` so installed apps fetch the new one.

## Look and feel

The site uses the Gus the Trailbot theme. Gus's poses are in `img/` (cut from the Gus character sheet). The fonts (Lilita One and Nunito, SIL Open Font License) are in `lib/fonts/`, so they load even where Google Fonts is blocked.

## Files in `lib/`

- `aruco.js`, `cv.js`: js-aruco2 marker detection (MIT license, see `LICENSE.txt`)
- `trail-dictionary.js`: the 100 card codes (1–60 unchanged from the first version), chosen so no two codes are confusable in any rotation
- `trail-core.js`: card edge to answer mapping, shared by all pages
- `trail-sync.js`: Firebase live sync, with same-browser fallback
- `trail.css`: shared styles
