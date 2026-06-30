# 🌈 Atipa's Magic Games

A personalized princess arcade made for Atipa (age 7) to play on her iPad.
Three games, all with custom drawn graphics, background music, and touch controls:

- ⭐ **Star Catcher** — slide your finger to catch falling stars and gems
- 🏃 **Princess Runner** — tap to jump over obstacles
- 👻 **Magic Maze** — swipe to navigate the maze and eat the ghosts

Single HTML file — no install needed, works in Safari offline once loaded.

---

## Step 1 — Push to GitHub

> Do this once on your computer.

1. Go to **https://github.com** and sign in (or create a free account).
2. Click the **+** button (top right) → **New repository**.
3. Name it **ati-magical-star-catcher**.
4. Leave it **Public** (Render needs to read it).
5. Do **NOT** tick "Add a README" — leave everything else blank.
6. Click **Create repository**.
7. GitHub will show you a page with commands. Copy the HTTPS address (looks like `https://github.com/YOUR-NAME/ati-magical-star-catcher.git`).
8. Open **PowerShell** or **Command Prompt** on your computer, run these three lines (replace the URL with yours):

```
cd "C:\Users\PRECISION 5550\ati-magical-star-catcher"
git remote add origin https://github.com/YOUR-NAME/ati-magical-star-catcher.git
git push -u origin master
```

9. It will ask for your GitHub username and password (use a Personal Access Token as the password — GitHub → Settings → Developer settings → Personal access tokens → Generate new token, tick "repo").

---

## Step 2 — Deploy to Render

> Do this after Step 1 is done.

1. Go to **https://render.com** and sign in (free, sign in with GitHub).
2. Click **New +** → **Static Site**.
3. Click **Connect GitHub**, find **ati-magical-star-catcher** and click **Connect**.
4. Fill in:
   - **Name:** `ati-magical-star-catcher`
   - **Branch:** `master`
   - **Build Command:** *(leave completely blank)*
   - **Publish Directory:** `.`  ← just a dot
5. Click **Create Static Site**.
6. Wait about 1 minute — it will say **Live** with a web address like `https://ati-magical-star-catcher.onrender.com`.
7. Open that address on the iPad in Safari.
8. Tap **Share → Add to Home Screen** so Atipa gets a tappable icon. Done! 🎉

> Every time you push new code to GitHub, Render rebuilds automatically in about 1 minute.

---

## Local testing

Run the server (Node.js required):

```
node "C:\Users\PRECISION 5550\ati-magical-star-catcher\server.js"
```

Then open:
- On this computer: `http://localhost:8080`
- On the iPad (same Wi-Fi): the IP address printed in the terminal

Press Ctrl+C to stop the server.

---

## Controls

| Game | Control |
|------|---------|
| Star Catcher | Drag finger left/right |
| Princess Runner | Tap anywhere to jump |
| Magic Maze | Swipe ← → ↑ ↓ |

Buttons: 🔊 mute/unmute · 🗣️ toggle Atipa voice · 🏠 go home
