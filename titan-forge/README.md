# Titan Forge — Gym Website

## Setup

1. `npm install gsap` (agar already installed nahi hai)
2. Yeh saari files apne project ke `src/` folder mein is structure ke sath copy karein:

```
src/
  App.jsx
  App.css
  sections/
    Navbar.jsx / Navbar.css
    Home.jsx / Home.css
    About.jsx / About.css
    Trainer.jsx / Trainer.css
    Environment.jsx / Environment.css
    Footer.jsx / Footer.css
  components/
    MagicBento.jsx / MagicBento.css
    DepthCarousel.jsx / DepthCarousel.css
```

3. Apni images/videos ek `public/assets/` folder mein daalein (root ke `public/`
   folder ke andar `assets` folder banayein), exactly yeh filenames ke sath:

```
public/assets/
  battle rope.jpg
  both.jpg
  dumble.jpg
  enviroment.jpg
  girl.jpg
  gym boy.mp4
  heavy dumble.jpg
  strong 2.jpg
  strong girl.jpg
  together fun.jpg
  trainer.mp4
```

   **Tip:** filenames mein spaces se kabhi kabhi bundler issues ho sakte hain.
   Agar koi image load na ho to filename se spaces hata kar dashes laga dein
   (e.g. `battle-rope.jpg`) aur corresponding `.jsx` file mein path update kar
   dein (`MagicBento.jsx`, `Home.jsx`, `Trainer.jsx`, `Environment.jsx`).

4. `App.css` mein Google Fonts (Anton + Jost) already `@import` ho rahe hain —
   internet chahiye build/dev ke waqt. Agar production mein self-host karna ho
   to fonts download karke `@font-face` use kar lein.

## Notes

- Home video background **blur nahi kiya gaya** — sirf niche halka gradient
  scrim hai taake text readable rahe.
- Sab sections fully responsive hain: mobile, tablet, desktop breakpoints
  handle kiye gaye hain (Navbar mobile menu, Trainer stack, Bento grid 1 → 2 →
  4 columns, Environment slider height adjust).
- Footer mein location aur contact **temporary/placeholder** hain — inhe apni
  real details se replace kar dein.
- Contact form intentionally add nahi kiya (as requested).
- Colors: background `#0a0a0a`, accent `#133458`, main text `#a8a492`.
