# 🌈 ATI's Magical Star Catcher

A magical, touch-friendly star-catching game made for ATI (age 7) to play on her iPad.
She slides her finger to move a rainbow princess 👸 and catches falling stars ⭐, potions 🧪,
gems 💎 and rare unicorns 🦄 — while dodging the rain clouds 🌧️.

It's a single web page (`index.html`) with no installs, no internet needed once loaded,
and lovely sound and sparkles.

## How to host it on Render (so ATI can open it on her iPad)

1. Go to **https://render.com** and sign in (you can sign in with GitHub — free).
2. Click **New +** → **Static Site**.
3. Connect your GitHub and pick the repository **ati-magical-star-catcher**.
4. Fill in the settings:
   - **Name:** `ati-magical-star-catcher` (this becomes part of the web address)
   - **Branch:** `main`
   - **Build Command:** *(leave blank)*
   - **Publish Directory:** `.`  (just a dot)
5. Click **Create Static Site** and wait about a minute for it to say **Live**.
6. Copy the address Render gives you (something like
   `https://ati-magical-star-catcher.onrender.com`).
7. On the iPad, open **Safari**, go to that address, then tap **Share → Add to Home Screen**
   so ATI gets a tappable icon. Done! 🎉

> Tip: Render also reads the included `render.yaml`, so you can instead use
> **New + → Blueprint** and point it at this repo for an even quicker setup.

## Playing
- **Move:** slide your finger (or move the mouse / use arrow keys on a computer)
- **Catch** the good things for points; **avoid** catching the 🌧️ clouds (3 hearts)
- Every 10 catches = **level up** with a cheer for ATI
- The 🔊 button mutes/unmutes the sound
