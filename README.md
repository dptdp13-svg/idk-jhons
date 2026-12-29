# My Bots

A Character.AI-style chatbot that runs inside your own browser. No AI account, API key or per-message cost.
The app adds no content filter; how a bot behaves depends on the model you pick.

## Put it online (needed for the phone)

1. On GitHub: Settings → General → Change visibility → Public. (Free GitHub Pages needs a public repo. Your chats are never in the repo.)
2. Settings → Pages → Deploy from a branch → pick the branch with these files, folder `/ (root)` → Save.
3. After a minute, open `https://<your-github-name>.github.io/idk-jhons/` in Chrome.
4. Tap **Load AI** on Wi-Fi. Optional: Chrome menu → Add to Home screen.

## Or run it on a PC only

Download the repo, open a terminal in its folder, run `python -m http.server 8000`, then open `http://localhost:8000` in Chrome.

## Good to know

- **Graphics chip** models need WebGPU. If your browser does not have it, pick a **Processor** model: it works without, but replies are slower.
- The first load downloads the model (about 1 to 5 GB). Later loads use the saved copy.
- Chats and characters are saved in that browser only. Clearing site data erases them. Phone and PC don't sync.
- Long chats: the bot only remembers the most recent part.
- Small models make things up and drift out of character. Tap ↻ for another reply.
