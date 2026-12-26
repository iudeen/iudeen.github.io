# iudeen.com

Personal site and blog of Irfanuddin Shafi Ahmed, published at [iudeen.com](https://iudeen.com) by GitHub Pages. Pushing to `main` publishes the site, usually within a minute or so.

## Add a blog post

Each post is one Markdown file in `_posts/`.

### On GitHub

1. Choose **Add file → Create new file**.
2. Name it `_posts/YYYY-MM-DD-your-title.md`, for example `_posts/2026-12-27-my-first-post.md`. Typing the `/` creates the folder.
3. Paste this in and write the post below the second `---`:

   ```markdown
   ---
   title: My first post
   description: One sentence shown in the blog list and in search results.
   ---

   Write your post here.

   ## A heading

   Text with **bold** and a [link](https://example.com).
   ```

4. Commit to `main`.

The post appears at `iudeen.com/blog/your-title/`. The blog list and RSS feed update by themselves.

### On your computer

Create the same file in `_posts/`, then commit and push to `main`.

If GitHub rejects the push with "Your push would publish a private email address", set this repo to your GitHub no-reply address, listed at <https://github.com/settings/emails>:

```bash
git config user.email "ID+USERNAME@users.noreply.github.com"
```

Then redo the rejected commit with `git commit --amend --reset-author --no-edit` and push again.

### Good to know

- **File name:** it must start with the date as `YYYY-MM-DD-`, or the post won't appear. The rest becomes the web address, so use lowercase words joined by hyphens.
- **Future dates:** a post dated in the future stays hidden until the site is next built on or after that day. Push any change to trigger a build.
- **Colons in titles:** put the title in quotes, like `title: "FastAPI: lessons learned"`.
- **Images:** put them in `assets/` and add them with `![Description](/assets/photo.png)`.
- **Drafts:** files in `_drafts/` are not published on the site, but anyone can read them in this public repo.
- **Formatting examples:** [`_drafts/example-post.md`](_drafts/example-post.md) shows code blocks, tables and quotes.

## What's where

| Path | Purpose |
|---|---|
| `index.html` | Homepage |
| `_posts/` | Published blog posts (created with the first post) |
| `_drafts/example-post.md` | Template for new posts |
| `blog/index.html` | Blog list |
| `_layouts/` | Page shell (`blog.html`) and single post (`post.html`) |
| `assets/site.css`, `assets/site.js` | Styles, menu and theme code shared by every page |
| `assets/blog.css` | Blog-only styles |
| `assets/social-card.png` | Preview image for shared links |
| `_config.yml` | Jekyll settings |
| `CNAME` | Custom domain; deleting it takes the site off iudeen.com |

## Domain

DNS is managed in Cloudflare. Keep the `iudeen.com` and `www` records on "DNS only": turning the proxy on can stop GitHub renewing the HTTPS certificate.
