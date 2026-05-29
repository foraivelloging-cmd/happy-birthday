# 🎂 Interactive Birthday Surprise Card Creator (PWA) 🎁

An extremely interactive, beautifully animated, full-stack Progressive Web App (PWA) to create, customize, and share password-protected dynamic birthday surprise cards for your special ones!

---

## 🚀 Amazing Progressive Web App (PWA) Integration

This platform has been fully optimized to work as a Native App on iOS, Android, and Desktop:
1. **Natively Installable**: Features double-sided install capabilities. 
   - When a creator is customizing a website inside the **Admin Dashboard**, a beautiful, glowing **"Install Creator App"** badge appears directly in the header bar.
   - When a user or celebrant opens any card link, a gorgeous **themed side-pop-up** slides into view with floating present box animations prompting them to install the web app with a single click.
2. **Offline Mode**: Supported by a custom, highly optimized cache service worker (`/sw.js`). Uses a **Network-First** cache strategy, ensuring celebrants always see real-time updates when connected, falling back seamlessly to cached card elements if their offline connection drops!
3. **Responsive Display Icons**: Integrated high-contrast custom SVG icons designed specifically with glowing candle cakes and decorative floating hearts, supporting responsive circle/teardrop icon masking on Android/iOS devices (`icon-maskable-512.svg`).

---

## ✨ Outstanding Features (Powered by Saqib)

### 🐧 The Penguins & Interactive Gifts Journey:
- Fully restructured game logic:
  - When the celebrant selects the first penguin, they open a marvelous dynamic gift box.
  - When closing, rather than forcing them forward, they go **Back** to choose the next penguin.
  - When selecting the second penguin, they view a sweet gallery description and interactive elements, then cleanly go **Back**.
  - On the third penguin selection, they are prompted with a secure **"Continue your surprise"** option to advance the journey!

### ⚙️ Workspace Customizer Controls:
- Create custom link slugs (like `/card/friend-name`).
- Upload beautiful photos, set background songs, write tailored sweet letters, configure custom balloons, and assign locks.
- **Admin Password**: Superadmin page (`/admin`) is securely unlocked via `saqibadmin`.
- **Exclusivity**: Creation requires special invite codes. Unregistered creators can easily tap the custom **Buy Code / Contact Saqib** button, which loads a Google search redirecting them directly to Saqib (`https://www.google.com/search?q=saqib24`).

---

## 🛠️ How to Run & Deploy

### Development Mode
Boot up your instant Vite development server:
```bash
npm run dev
```

### Production Build
Bundle and minify the frontend assets to the `dist/` directory:
```bash
npm run build
```

---

*Handcrafted with love. Powered with pride by **Saqib** ✨*
