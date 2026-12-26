# Instructions for coding agents

Read [README.md](README.md) first. It covers the file layout and how to add a post.

## Publishing

- Pushing to `main` publishes the live site. Work on a branch and open a pull request unless the user asks for a direct push.
- GitHub rejects commits that use the owner's private email. If that happens, use their GitHub no-reply address. Don't change their GitHub privacy setting.

## Writing posts

- Start from `_drafts/example-post.md` and save to `_posts/YYYY-MM-DD-your-title.md`, using today's date unless told otherwise.
- `title` and `description` are required. Don't set `layout`, `date` or `permalink`: `_config.yml` and the file name handle them.
- The page already shows the title as its `h1`, so start headings in the post at `##`.
- Posts are published under the owner's name. Don't invent experiences, opinions, figures, quotes or commits. Ask, or leave a clear gap in a draft.
- To show Liquid syntax (`{{ }}` or `{% %}`) in a post, wrap it in `{% raw %}` and `{% endraw %}`, or the build may fail.

## Changing the site

- GitHub Pages builds with Jekyll 3.10 and only [its supported plugins](https://pages.github.com/versions/). There is no Node build and no GitHub Actions workflow in this repo.
- `index.html` has no front matter, so Jekyll copies it as is and Liquid doesn't work in it. The menu and footer are therefore duplicated in `index.html` and `_layouts/blog.html`: change both.
- `assets/site.css` and `assets/site.js` affect every page, so check the homepage and the blog after editing them.
- Use the CSS variables at the top of `assets/site.css` for colours. Check dark and light mode, at phone width and around 820px, where the menu switches to its compact form.
- Don't put `backdrop-filter`, `filter` or `transform` on `nav`: it breaks the full-screen mobile menu.
- Don't delete `CNAME`.
- Add new top-level documentation files to `exclude` in `_config.yml`, or they may be published as pages.
