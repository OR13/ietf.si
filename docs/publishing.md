# Publish with GitHub Pages

The remote is `OR13/ietf.si` and the default branch is `main`. The custom domain is configured as https://ietf.si/; the original project address is https://or13.github.io/ietf.si/. This setup uses GitHub Actions, not branch-folder publishing.

## First publication

1. Run `npm ci` and `npm test` locally.
2. Open https://github.com/OR13/ietf.si/settings/pages. Under **Build and deployment → Source**, select **GitHub Actions**. If GitHub requires an initial commit before enabling Pages, push first, enable it, then rerun the workflow.
3. Review and commit the scaffold, then push:

   ```sh
   git add .
   git commit -m "Initialize static site, OKF knowledge bundle, and agent skills"
   git push -u origin main
   ```

4. Open https://github.com/OR13/ietf.si/actions. Watch **Deploy GitHub Pages** complete. If necessary, select the workflow and **Run workflow → main**. The deployment job links to the published URL.
5. Open the URL and verify HTTPS, the home page, its globe, briefings, navigation and footer, `/assets/social-card.png`, and `/sitemap.xml` beneath the site's base path. View page source to confirm canonical, `og:url`, image URLs, and JSON-LD all use the published address.

PRs validate without deploying. Pushes to `main` build and deploy. Pages permissions are scoped to the deployment job; only `dist/` is uploaded. No personal access token is required for this workflow. See [GitHub's custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Verify a website release

After Pages succeeds, fetch [the live release record](https://ietf.si/release.json)
and match its version and full source commit to the deployed workflow. Also
check the public sitemap and the intended briefing pages. The release record
identifies the site build; it does not approve or publish a draft. Reader
skills and research archives prepared by `npm run release:prepare` remain
local previews, outside the Pages upload.

## Optional custom domain: ietf.si

Configure the domain only if you control it. Follow [GitHub's current custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), including domain verification and the apex DNS records specified there. Do not point an apex CNAME at a repository path.

In the repository's Pages settings, set the custom domain to `ietf.si`. Configure DNS at the domain provider, wait for DNS and certificate provisioning, then enable **Enforce HTTPS**. For Actions deployments, configure the domain in Pages settings; a source `CNAME` file is not the domain configuration mechanism.

`site/config.json` already uses `https://ietf.si/` so local builds match the configured domain. Rerun the deployment after the domain change: CI obtains the configured base URL from `configure-pages`, which regenerates canonical URLs, JSON-LD identifiers, image URLs, robots, and sitemap together. Verify both the new URL and any old-URL redirect before sharing broadly.

## Search and sharing checks

- Use https://validator.schema.org/ to inspect the live Schema.org graph. WebSite/WebPage markup does not promise a Google rich result.
- Inspect live Open Graph metadata using the target platform's sharing debugger (for example https://developers.facebook.com/tools/debug/). The build renders title cards for the homepage, briefings, brand specification, and model profiles. Open Graph uses a 1200 × 630 PNG and X uses a 1200 × 600 PNG. Both supply alternative text, and image URLs include a content version for cache refreshes. Platforms decide when to re-read a page's metadata.
- Check the SI icon at `/favicon.png` and the Apple touch icon at `/apple-touch-icon.png`. The homepage, briefings, brand specification, and model profiles all link to them. Briefing JSON-LD supplies 16:9, 4:3, and 1:1 image variants alongside the share card and includes a publication date only when recorded.
- Record the first successful deployment of a briefing in `site/briefing-publications.json` when the date is verified after the editorial record was sealed. The timestamp comes from the public deployment record and remains stable when the briefing is regenerated.
- Verify the site in Google Search Console and submit the absolute sitemap URL after deployment. On a project URL, `robots.txt` under `/ietf.si/` is not origin-level robots policy; Google reads `/robots.txt` at the host root. A custom domain removes this limitation.
- Future resources should get stable paths, unique titles/descriptions and share images, relevant Schema.org types, citations, and truthful dates. Add only real published URLs to the sitemap, keep missing paths as 404s, and arrange redirects when paths change.

The scaffold checks metadata consistency locally. Live crawling, platform previews, DNS, and indexing must be checked after publication. Ranking and preview appearance cannot be guaranteed by markup.

## Public URLs

Home is `/`; the brand strategy page is `/brand/` (GitHub Pages normalizes `/brand` to the directory URL). Briefings use `/YYYY-MM/{slug}/`. Use short, descriptive, lowercase words separated by hyphens. Name the article's specific subject rather than its broad category. Omit file extensions, mutable status words and day-level date directories. Keep a published slug stable when the headline or evidence date changes; a genuinely new story gets a new specific slug. No legacy routes are retained for this initial URL setup.

This follows [Google's descriptive URL guidance](https://developers.google.com/search/docs/crawling-indexing/url-structure) and [W3C's stable URI principles](https://www.w3.org/Provider/Style/URI).

The `urlMonth` field fixes the article’s URL month at initial publication (for example `2026-12`). It is independent of `asOf`, which records evidence freshness. Do not move an existing article when refreshing evidence; new articles receive their own publication month and slug.
