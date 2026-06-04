Jabin Portfolio — quick guide

What changed
- Added a modern hero and project grid.
- Uses `mini-removebg-preview.png` as the hero portrait (`<img class="hero-image">`).
- `main.js` contains friendly, commented JavaScript for:
  - theme toggle (saved in localStorage)
  - "This & More" panel toggle
  - simple project filters
  - contact form feedback (no backend)
  - copy-email to clipboard
  - subtle tile tilt interaction
- `Style.css` contains simple CSS variables for dark/light themes and responsive layout.

How to test locally
1. Open `index.html` in your browser (double-click or use a Live Server).
2. Click the moon/sun button to toggle theme.
3. Click "This & More" to reveal the panel.
4. Click filter buttons to dim non-matching projects.
5. Hover project tiles to see a small tilt effect.
6. Use the contact form; it's simulated and won't send email.

Where to customize
- Replace `mini-removebg-preview.png` with your chosen portrait (keep the same filename or update `index.html`).
- Update the email in `main.js` near the `copyEmailBtn` section.
- Edit project tiles in `index.html` under the `#projects` section.

If you'd like, I can:
- Replace placeholder text with your real bio and project links.
- Add a real contact backend (serverless function) to send emails.
- Improve typography by adding a Google Font and better spacing.

Tell me what content you'd like added and I'll update the files.