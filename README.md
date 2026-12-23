# sanjaynainwal.vercel.app

Plain HTML, one stylesheet and two small scripts. There is nothing to install or build, so there is nothing to go out of date.

| To change | Edit |
| --- | --- |
| The front page | `public/index.html` |
| Jobs and clients in full | `public/work/index.html` |
| Projects | `public/projects/index.html` |
| The Ascend page | `public/ascend/index.html` |
| Colours and type | the top of `public/site.css` |
| The payments picture | `public/payments.js` |
| What gets counted | `public/analytics.js` |
| Resume | replace `public/resume.pdf` |
| Old addresses, security headers | `vercel.json` |

A new job goes in three places: the full story in `work/index.html`, one line in the Work list on `index.html`, and the resume.

## Who visits

- **Google Analytics** (the same property the old site used, `G-WJR799DQGP`): visits, plus `resume_open`, `contact_click`, `product_open`, `ascend_interest`, `demo_play` and `section_view`. Under Admin, Events, mark the first four as key events to see them on the home report.
- **Vercel** (project, Analytics and Speed Insights): visits without cookies, and real loading speed. The free plan keeps 31 days.
- **Leave yourself out:** open the site once as `/?me` on each of your devices.
- **See what brings people in:** share a tagged link, and Google Analytics shows each source by name.

| Where | Link to share |
| --- | --- |
| LinkedIn profile | `https://sanjaynainwal.vercel.app/?utm_source=linkedin&utm_medium=profile` |
| GitHub profile | `https://sanjaynainwal.vercel.app/?utm_source=github&utm_medium=profile` |
| Resume | `https://sanjaynainwal.vercel.app/?utm_source=resume` |
| Job applications | `https://sanjaynainwal.vercel.app/?utm_source=application&utm_campaign=company-name` |
| Freelance proposals | `https://sanjaynainwal.vercel.app/work?utm_source=proposal&utm_campaign=client-name` |

Visitors from Europe, the UK and Switzerland are counted without cookies. Do Not Track switches Google Analytics off. Previews are never sent to Google.

## Working on it

**See it locally:** `cd public && python -m http.server`, then open http://localhost:8000

**Pictures** come as `.avif` with a `.jpg` for older browsers. Make both when you replace one:
`ffmpeg -i new.png -vf scale=960:-2 -c:v libaom-av1 -still-picture 1 -crf 30 name.avif` and
`ffmpeg -i new.png -vf scale=960:-2 -q:v 4 name.jpg`

**Once a year:** check the product links still work, the current job is right, and the resume is the latest one.

Page transitions and the recovery chart's animation use newer CSS that older browsers skip. Everything works without JavaScript except the payments picture, which stays still.

The font is Anek Latin by Ek Type, under the SIL Open Font License (`public/fonts/OFL.txt`).
