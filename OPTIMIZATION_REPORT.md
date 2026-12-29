# Portfolio optimization report

December 30, 2026

The portfolio now exports as a **611.56 MB static site**, approximately **71% smaller** than the original production files and public assets combined. The largest deployed file is **40.43 MB**. The export fits within the 1 GB GitHub Pages site limit and GitHub’s 100 MiB Git file limit. No deployment, push, or DNS change was made. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

## Findings and changes

| Area | Findings and work completed |
| --- | --- |
| Stack and structure | Next.js 14 App Router, React 18, Tailwind CSS, and project data in `data/projects.js`. The homepage and 28 case studies use existing client interactions with static content. The CV PDF and contact links work without a backend. |
| Largest bottleneck | The original `public/` contained about 2.10 GB. Several reels exceeded GitHub’s per-file limit. The default Next.js image optimizer also needed a server, which GitHub Pages cannot run. |
| Code quality | Removed the unused `SkillGroup` component, an unused variable, a nonexistent Tailwind utility, and stale setup comments. Reused one intersection observer for scroll reveals. Changed the scroll-progress bar to update once per animation frame without re-rendering React on scroll. Filter changes reset expansion in the click handler. Both lint and production builds pass without warnings. |
| Media rendering | Replaced runtime image requests with prebuilt WebP and native responsive candidates. Added intrinsic dimensions to keep natural-ratio images from shifting the page. Kept cover prioritization and lazy loading for gallery images. Card image sizes match the grid’s real widths. |
| Broken assets | Fixed Linux-sensitive icon filename casing, Marquins’ JPG/WebP mismatch, and the BeanCart filename. Used an existing Afterglow poster in place of its missing image. Recovered the exact navbar mark previously served from the local image cache and used it for the favicon, eliminating the favicon 404. |
| JavaScript and fonts | The homepage receives only project-card data and skips prefetching every visible case study. Inter and Manrope are self-hosted as Latin variable WOFF2 files with their licenses. Both are preloaded with `font-display: swap`. The build works without requesting Google Fonts. |
| SEO and accessibility | Added project-specific Open Graph data, canonical URLs, a sitemap, and a robots file. Production URLs are generated from the configured Pages site address. Category filters expose their pressed state, closed mobile-menu links stay out of the keyboard tab order, and decorative card images avoid repeating nearby titles. Existing heading hierarchy and visible focus styles are retained. |
| Deployment | Added a manually triggered GitHub Actions workflow. It detects root or repository-subpath hosting, runs lint, builds and verifies the export, and uploads only `out/`. It uses GitHub’s standard deployment token permissions. [GitHub Pages workflow setup](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Next.js 14 static exports](https://nextjs.org/docs/14/app/building-your-application/deploying/static-exports) |

## Size and media results

MB and GB below are decimal. Source sizes exclude installed dependencies, generated output, and the backup. The baseline used a Next.js server build, so its production estimate combines `public/` with the measured server and static build output. The final export size is the exact logical size of `out/`.

| Measure | Before | After |
| --- | ---: | ---: |
| Project source and media | 2.100 GB | 608.51 MB |
| Public images | 818.71 MB | 288.74 MB |
| Public videos and reel posters | 1,279.67 MB | 317.86 MB |
| Production files and public assets | About 2.105 GB with a Next.js server | 611.56 MB static export |
| Largest public asset | 117.51 MB | 40.43 MB |
| Homepage first-load JS, Next.js build metric | 119 KB | 103 KB |
| Case study first-load JS, Next.js build metric | 102 KB | 104 KB |

The image pass inventoried 396 referenced images and added the existing Afterglow replacement to the responsive manifest. It archived 394 superseded source rasters and retained the smaller original where the conversion offered little gain. The responsive image set occupies approximately **268.47 MB**, including smaller candidates, versus **797.99 MB** of originals in the encoding inventory. Full-width variants reach 2,240 pixels across. High-resolution artwork uses high-quality WebP and transparency is lossless where present. Color profiles were carried through when available. Smaller 640-pixel card candidates use a separately tuned quality setting. Vector illustration markup remains intact.

All 17 referenced reels use fast-start H.264 MP4. The largest sources were sized to fit a 1,080 by 1,920 portrait or 1,920 by 1,080 landscape envelope while preserving aspect ratio. Nine reels were resized. All retained their frame rate and audio-track presence, with a maximum measured duration difference of 0.02 seconds. Audio was retained with AAC where applicable. The player remains manual, loads a WebP poster, uses `preload="none"`, and pauses when it leaves the viewport.

| Reel group | Clips | Original MP4 | Optimized MP4 |
| --- | ---: | ---: | ---: |
| Again Kape | 3 | 147.09 MB | 30.62 MB |
| Flex & Flow | 3 | 238.21 MB | 111.83 MB |
| Legazy Street | 4 | 300.88 MB | 78.29 MB |
| Marquins PH | 4 | 44.26 MB | 9.94 MB |
| The Crib Lakehouse | 3 | 293.67 MB | 86.46 MB |
| **Total** | **17** | **1,024.11 MB** | **317.13 MB** |

The 17 poster files add 0.73 MB. Video encodes were checked for H.264, frame rate, audio-track presence, approximate duration and aspect ratio, and a metadata header before the media payload for fast start.

## Removed and archived files

- `components/SkillGroup.jsx` was unused. `public/robots.txt` was replaced by the generated `app/robots.js` route.
- Three unreferenced exports were moved out of `public/`. They were `public/videos/marquins/reel-5.mp4`, `public/videos/marquins/reel-6.mp4`, and `public/videos/flex&flow/may-23-reel.mp4`.
- Eighteen Finder metadata files and 394 superseded image originals were moved out of `public/`. The complete path list is in `.portfolio-backup/pre-optimization/retired-files.txt`.
- Nineteen other stock images or spare artwork files were left in place for possible future use. Their paths are recorded in `.portfolio-backup/pre-optimization/unreferenced-images.txt`.
- There were no unused direct package dependencies to remove. Applied the Next.js `14.2.35` maintenance patch and matching ESLint config, and refreshed browser compatibility data. React, Tailwind, and the application architecture stayed on their existing release lines.

## Lighthouse and verification

Local Chrome Lighthouse 13.9.1 measurements on the homepage. The baseline was the original production Next.js server. The final runs used the static preview. These are lab samples and do not measure real visitor conditions on GitHub Pages.

| Metric | Baseline mobile | Final mobile | Final desktop |
| --- | ---: | ---: | ---: |
| Performance | 100 | 100 | 100 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 96 | 100 | 100 |
| SEO | 100 | 100 | 100 |
| Largest Contentful Paint | 1.1 s | 1.1 s | 0.2 s |
| Speed Index | 1.3 s | 0.9 s | 0.4 s |
| Total Blocking Time | 0 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 | 0 |
| Homepage transfer | 374 KiB | 374 KiB | 394 KiB |

The mobile homepage was already scoring well. Its transfer and LCP remained comparable while the static export substantially reduced hosting size and optimized media transfer as visitors explore projects. The Best Practices score improved after fixing the missing favicon.

- `npm run lint` and `npm run build` passed. The export checker verified 31 HTML documents, 1,082 files, local asset and fragment links, and applicable size budgets. Root and `/portfolio` project-path configurations passed. The configured subpath sitemap contained all 29 indexable URLs.
- Chrome loaded all 29 public routes at widths of 1,440, 768, and 390 pixels. It checked primary headings, page-level horizontal overflow, and console and resource errors. It decoded 414 rendered image instances on desktop.
- Tested the mobile menu, category filtering, Show More and Show Less, case-study navigation, the CV popup and PDF response, both slider types, and the custom 404. Checked the sources and posters for all 17 videos. Played a representative reel on each of the five reel pages and confirmed off-screen pause.
- Compared nine before-and-after screenshots across the homepage, Marquins PH, and Daily UI. The comparison confirmed the existing framing, typography, spacing, and responsive layout in those samples. Small pixel differences include animation timing and image encoding. The comparison sheet and Lighthouse JSON are under `.portfolio-backup/audit/`.
- A repository-source scan found no matches for common API token and private-key signatures. The supplied CV remains a public asset as requested.

## Remaining items and recommendations

- The actual repository, GitHub account, and domain were unspecified. The workflow supplies the deployed canonical URL and base path once Pages is configured. GitHub-hosted behavior, certificate issuance, social previews, and real-world Core Web Vitals can be verified after an approved deployment.
- Facebook and Instagram returned HTTP 200 in the link check. LinkedIn and Behance declined automated requests. Their existing links were retained and need a signed-in or normal browser check to confirm the destination.
- The Church Posters project still contains pre-existing Marquins copy and supporting imagery. That content has been preserved pending the correct Church Posters content. Confirm project copy and video audio equivalents before publication as part of an editorial and manual accessibility review.
- `npm audit --omit=dev` still reports advisories in the Next.js 14 dependency line and related packages. The deployed artifact runs as static files with no Next.js request handlers. Review an upgrade to a supported release before using this project with a public Next.js server. The local security scan does not certify dependencies or hosting as vulnerability-free.
- Chrome and Lighthouse testing covered representative desktop, tablet, and mobile sizes. Physical devices, Safari playback, and manual assistive-technology testing remain separate checks.

## Deployment and recovery

See [README.md](README.md) for the GitHub Actions setup and the exact Namecheap apex and `www` DNS records. Use a local Git client to create the initial repository from this optimized workspace. Run the included workflow manually after approval. [Namecheap GitHub Pages setup](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/) · [GitHub HTTPS guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

The verified pre-change archive is `.portfolio-backup/pre-optimization/original.tar`. It contains the original source and media, including the CV. Extract it into a separate empty directory to recover individual files or restore the original working project. `.portfolio-backup/` is excluded from Git and the production export.
