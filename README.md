# sanjaynainwal.vercel.app

Plain HTML, one stylesheet and three small scripts. There is nothing to install or build, so there is nothing to go out of date.

| To change | Edit |
| --- | --- |
| The front page, with every job and client | `public/index.html` |
| Products, open source and early projects | `public/products/index.html` |
| The Ascend page | `public/ascend/index.html` |
| Colours and type | the top of `public/site.css` |
| The payments picture | `public/payments.js` |
| The "How long do you have?" control | `public/time.js`, and the `10 seconds` rules in `public/site.css` |
| What gets counted | `public/analytics.js` |
| Resume | replace `public/resume.pdf`. It is made with RenderCV from the resume file kept with Ascend |
| Old addresses, security headers | `vercel.json` |

A new job is a copy of one `<details class="row">` block. Give the current one `class="when on"`: green always means "running now", so only current jobs and live products get it.

A project that is live links to its site. A project that is open source links to GitHub. One that is both gets both links.

## When a detail changes

A new job, title, date or link has to change everywhere it is shown:

1. The resume file, then the PDF made from it, then `public/resume.pdf`.
2. `public/index.html`: the job itself, the facts under the photo, and the details for search engines near the top (`jobTitle`, `worksFor`).
3. For a product: `public/products/index.html`, its line on the front page, and `public/ascend/index.html` if it is Ascend.
4. For a new page: `public/sitemap.xml`.
5. Outside this repo: the [GitHub profile](https://github.com/nainwalsanju/nainwalsanju), LinkedIn, and any resume kept as a document.

Share `https://sanjaynainwal.vercel.app/resume.pdf` instead of a file, and people always get the latest one. Only write what can be backed up in an interview.

## Who visits

- **Google Analytics** (the same property the old site used, `G-WJR799DQGP`): visits, plus `resume_open`, `contact_click`, `product_open`, `ascend_interest`, `source_open`, `job_open`, `time_choice` (how long people say they have), `demo_play` and `section_view`. Under Admin, Events, mark the first four as key events to see them on the home report.
- **Vercel** (project, Analytics and Speed Insights): visits without cookies, and real loading speed. The free plan keeps 31 days.
- **Leave yourself out:** open the site once as `/?me` on each of your devices.
- **See what brings people in:** share a tagged link, and Google Analytics shows each source by name.

| Where | Link to share |
| --- | --- |
| LinkedIn profile | `https://sanjaynainwal.vercel.app/?utm_source=linkedin&utm_medium=profile` |
| GitHub profile | `https://sanjaynainwal.vercel.app/?utm_source=github&utm_medium=profile` |
| Resume | `https://sanjaynainwal.vercel.app/?utm_source=resume` |
| Job applications | `https://sanjaynainwal.vercel.app/?utm_source=application&utm_campaign=company-name` |
| Freelance proposals | `https://sanjaynainwal.vercel.app/products?utm_source=proposal&utm_campaign=client-name` |

Visitors from Europe, the UK and Switzerland are counted without cookies. Do Not Track switches Google Analytics off. Previews are never sent to Google.

## Working on it

**See it locally:** `cd public && python -m http.server`, then open http://localhost:8000

**Publishing:** open a pull request. Vercel builds a preview, and merging to `main` puts it live. Aim for a Lighthouse score of 100 in all four categories, in light and dark.

**Pictures** come as `.avif` with a `.jpg` for older browsers. Make both when you replace one:
`ffmpeg -i new.png -vf scale=960:-2 -c:v libaom-av1 -still-picture 1 -crf 30 name.avif` and
`ffmpeg -i new.png -vf scale=960:-2 -q:v 4 name.jpg`

**Once a year:** check the product links still work, the current job is right, and the resume is the latest one.

Page transitions and the sliding job details use newer CSS that older browsers skip. Without JavaScript every job still opens; the time control and the payments picture are left out.

The font is Schibsted Grotesk, under the SIL Open Font License (`public/fonts/OFL.txt`).
