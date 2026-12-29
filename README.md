# Renato Roldan Jr. Portfolio

A static portfolio built with Next.js App Router, React, and Tailwind CSS. The site uses the original Manrope and Inter typefaces, self-hosted under `app/fonts/`. Project copy and media references live in `data/projects.js`.

## Local development and production preview

```bash
npm ci
npm run dev
```

For a production preview, stop the dev server first and run:

```bash
npm run lint
npm run build
python3 scripts/verify-export.py out
npm start
```

Open `http://127.0.0.1:3000`. The preview command needs Python 3. `out/` contains the complete static site, including the CV, images, and reels. The email link uses the visitor’s email app. There is no application server, database, contact form handler, or image optimization endpoint to deploy.

For a project-site URL such as `https://USERNAME.github.io/REPOSITORY/`, build with both `NEXT_PUBLIC_BASE_PATH=/REPOSITORY` and `SITE_URL=https://USERNAME.github.io/REPOSITORY`. The directory `out/` is still the upload root. Use a root build for a custom domain. Set `SITE_URL` to the actual HTTPS URL to populate the sitemap, canonical links, and social metadata.

## Update portfolio content

- Edit `data/projects.js` for titles, briefs, and galleries. Use each project’s `caseStudy.briefHeadline` for the UI/UX brief heading.
- Add images to `public/images/` and use the exact filename and capitalization in the project. WebP, PNG, JPEG, and SVG work. `data/image-sizes.json` optionally defines `[width, height, [responsivePath, responsiveWidth], ...]` per image. Supply the true dimensions to reserve space for natural-proportion artwork.
- Add reels as `{ video: "/videos/example.mp4", poster: "/videos/example.webp" }`. Use fast-start H.264 MP4 with AAC if audio is present. Keep editable originals outside `public/`.
- Replace `public/Renato_Roldan_Jr_CV.pdf` to update the CV link without changing the button.

## Deploy to GitHub Pages

1. Commit the reviewed source, `public/`, and `.github/workflows/pages.yml` to the GitHub repository. Use Git locally to upload the project, since some assets exceed the browser uploader’s 25 MiB per-file limit. The ignore file excludes build output, installed dependencies, and the backup.
2. In the repository’s **Settings → Pages → Build and deployment**, select **GitHub Actions**. GitHub Pages on GitHub Free requires a public repository.
3. Push changes to `main` to deploy automatically. To retry a deployment or rebuild after changing the custom domain, open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main`. The workflow detects the Pages base URL, lints the source, builds and verifies the export, and deploys `out/`.
4. When the deployment completes, open the Pages URL and test a directly loaded project URL, the CV button, and a reel. GitHub provides HTTPS for the default `github.io` address.

[GitHub Pages workflow setup](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

## Connect a Namecheap domain

1. Verify ownership under your GitHub account’s **Settings → Pages** using the TXT record GitHub gives you. For an apex domain such as `example.com`, add it to the portfolio repository under **Settings → Pages → Custom domain** before pointing the DNS records at GitHub.
2. If Namecheap hosts your DNS, open **Domain List → Manage → Advanced DNS → Host Records**. Add the records below. If you use another DNS provider’s nameservers, make the equivalent changes there. `USERNAME` is the GitHub account or organization that owns the repository.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `USERNAME.github.io` |

3. Use Automatic TTL. Remove conflicting parking, redirects, or address records for `@` and `www`. Keep unrelated MX and TXT records. When adding IPv6, use the four `AAAA` values in GitHub’s custom-domain guide. GitHub recommends avoiding wildcard records.
4. Wait for GitHub’s DNS check and certificate provisioning, then enable **Enforce HTTPS** under **Settings → Pages**. Run the workflow again so it builds with the custom URL and an empty base path. Check that the canonical domain and its `www` redirect work over HTTPS. GitHub Actions deployments get the custom domain from Pages settings.

[Namecheap DNS setup for GitHub Pages](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/) · [GitHub custom-domain records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [GitHub HTTPS setup](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

See `OPTIMIZATION_REPORT.md` for the audit, measurements, and verification coverage.
