# SAFI — portfolio site

Static site for GitHub Pages. No build step and no frameworks.

## Put it online (free, about 10 minutes)

1. Sign in to github.com yourself.
2. Click **+** → **New repository**.
   - Name it exactly **`YOUR-USERNAME.github.io`**, using your real GitHub username.
   - Set it to **Public**, then click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in **everything inside this folder**, including the `images` folder, then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
5. After 1–2 minutes your site is live at **https://YOUR-USERNAME.github.io**.

Tip: if your username isn't brand-friendly, you can create a new free account named `safiart` (or similar) for a cleaner URL.

## Before you upload: edit `data.js`

- `email`: your real email. The contact form uses it.
- `tools`: replace the list with the software you actually use.
- `about`: check the text and rewrite it in your own words.
- `PROJECTS`: check that each project sits in the right category, and add descriptions.
- `EXPERIENCE`: your work history, newest first. Empty the list to hide the Experience section.

## Adding artwork

1. Export images as **JPG, about 1600–2400px on the long side, under ~500 KB each**. Big PNGs make the site slow.
2. Put them in `images/projects/`. Use simple names with no spaces, e.g. `king-of-light-1.jpg`.
3. List them in the project's `images` array in `data.js`. The first image is the thumbnail.
4. For animations, put the `.mp4` (and a still image to show before it plays) in `images/projects/` and list them in
   `videos`, e.g. `videos: [{ src: "images/projects/x.mp4", poster: "images/projects/x-poster.jpg" }]`.
   Keep each video under ~20 MB. A YouTube **embed** link (`https://www.youtube.com/embed/VIDEO_ID`) also works as `src`.
5. Upload the changed files to GitHub again (Add file → Upload files), or ask Claude to push them. The site updates within a minute or two.

## Contact form

The form uses **FormSubmit** (formsubmit.co), which is free and needs no account.
The **first time** someone sends a message, FormSubmit emails you a confirmation link. Click it once and every message after that goes to your inbox.
Send yourself a test message right after going live so you're the first.

FormSubmit then gives you a random alias string. To keep your email address out of the page source, replace the address in `data.js` with that alias.

## Custom domain later

Buy a domain (e.g. safiart.com), then set it in **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.
