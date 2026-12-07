# Ash C.S. — personal website

Built with [Astro](https://astro.build). Posts and projects are Markdown files you edit in a browser at `/admin`. Hosted for free on Netlify.

## Run it on your computer

```sh
npm install        # once
npm run dev        # then open http://localhost:4321
```

## Writing posts

**From the admin page:** go to `/admin` on the live site, sign in, and choose **Posts → New Post**. Pick a type (blog, doodle, note or link), add images and publish. The site rebuilds itself in about a minute.

**Locally, without publishing:** run `npm run dev`, open `http://localhost:4321/admin/` in Chrome or Edge, choose **Work with Local Repository** and select this folder. Changes save straight to your files.

**By hand:** add a `.md` file to `src/content/posts/` and copy the top section (the bit between the `---` lines) from an existing post.

Phone photos are shrunk when you upload them and resized again when the site builds, so 3 MB images are fine.

Set **Draft** on a post to keep it off the live site.

## Putting it online (one time, about 20 minutes)

1. **Put the code on GitHub.** Create an empty repository on github.com, then in this folder run:
   ```sh
   git init && git add . && git commit -m "first draft"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. **Connect Netlify.** On netlify.com, choose **Add new site → Import an existing project → GitHub** and pick the repository. The build settings are already in `netlify.toml`, so just deploy.
3. **Point everything at your real address.** Replace `ash-cs.netlify.app` in `astro.config.mjs` and in `public/admin/config.yml` with your Netlify address. In `config.yml`, also set `repo:` to `YOUR-USERNAME/YOUR-REPO`. Commit and push.
4. **Sign in to the admin page.** On GitHub, go to **Settings → Developer settings → Fine-grained tokens** and create a token with access to this repository only and **Contents: Read and write** permission. At `/admin`, choose **Sign in with Token** and paste it.
5. **Turn on the guestbook.**
   - In Netlify, open **Forms** and click **Enable form detection**, then redeploy.
   - In Netlify, go to **User settings → Applications → Personal access tokens** and create a token.
   - Open your site (Netlify now calls it a "project") and go to **Project configuration → Environment variables → Add a variable**. Set the key to `NETLIFY_API_TOKEN` and the value to that token, keep all scopes selected, save, and redeploy.
   - To delete a note: **Forms → guestbook**, then delete the submission. Netlify filters spam automatically.

## Swapping placeholders for the real thing

| What | Where |
| --- | --- |
| Name, landing text, bio fragments, LinkedIn/GitHub links | `/admin` → Site settings (or `src/data/site.json`) |
| Self-portrait doodle | `/admin` → Site settings, or replace `public/doodles/me.svg` |
| Projects | `/admin` → Projects (or `src/content/projects/`) |
| Sample posts and doodles | `/admin` → Posts. Delete them or write over them. |
| Hand-drawn arrows, icons, hidden doodles | `src/components/Doodle.astro` (each one is a short SVG path) |
| Browser tab icon | `public/favicon.svg` |
| Page and post-type colours | top of `src/styles/global.css` |

## Easter eggs

Hidden doodles appear when you hover over or tap their spots, or type `doodle` anywhere on the site. Their spots are marked by the `HiddenDoodle` component in each page.
