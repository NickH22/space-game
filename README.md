# Space Dodger (Local Dev + Deployment Practice Project)

This project is intentionally small so you can practice the full lifecycle:
- set up local development
- run and iterate on a web app
- deploy the exact same app publicly

## 1) Prerequisites

- Node.js 18+
- npm
- Git
- A GitHub account
- A Vercel account (free is fine)

Check versions:

```bash
node -v
npm -v
git --version
```

## 2) Local setup

From this project folder:

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

Gameplay:
- Move with `Left/Right` arrows or `A/D`
- Avoid rocks
- Your best score is saved in browser local storage

## 3) First deployment (Vercel)

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel
```

Then follow prompts:
- Link to your Vercel account
- Use current directory
- Use defaults for framework detection (this is a custom Node app)

For production deployment:

```bash
vercel --prod
```

### Option B: GitHub + Vercel dashboard

1. Create a new GitHub repo.
2. Push this code:

```bash
git init
git add .
git commit -m "Initial Space Dodger project"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

3. In Vercel dashboard, import that repo and deploy.

## 4) Learning milestones

Use this sequence to learn deployment safely:

1. Make a tiny code change locally (for example ship color).
2. Run locally and verify behavior.
3. Commit and push.
4. Redeploy.
5. Verify the public URL reflects your update.
6. Repeat with one feature at a time.

## 5) Good next upgrades

- Add start screen + difficulty levels
- Add sound effects
- Add TypeScript
- Add tests for pure game logic
- Add CI with GitHub Actions

## 6) Basic troubleshooting

- `EADDRINUSE` on port 3000: stop other process or run `PORT=3001 npm run dev`
- Deployment fails on Node version: set Node 18+ in deployment settings
- Game not updating after deploy: hard refresh browser cache
