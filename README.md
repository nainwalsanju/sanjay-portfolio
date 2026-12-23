# sanjaynainwal.vercel.app

Plain HTML, one stylesheet and one small script. There is nothing to install or build, so there is nothing to go out of date.

| To change | Edit |
| --- | --- |
| Words, jobs, products, links | `public/index.html` |
| The Ascend page | `public/ascend/index.html` |
| Colours and type | the top of `public/site.css` |
| The payments picture | `public/payments.js` |
| Resume | replace `public/resume.pdf` |
| Old addresses, security headers | `vercel.json` |

**See it locally:** `cd public && python -m http.server`, then open http://localhost:8000

**Pictures** come as `.avif` with a `.jpg` for older browsers. Make both when you replace one:
`ffmpeg -i new.png -vf scale=960:-2 -c:v libaom-av1 -still-picture 1 -crf 30 name.avif` and
`ffmpeg -i new.png -vf scale=960:-2 -q:v 4 name.jpg`

**Once a year:** check the product links still work, the current job is right, and the resume is the latest one.

Page transitions and the recovery chart's animation use newer CSS that older browsers skip. Everything works without JavaScript except the payments picture, which stays still.

The font is Anek Latin by Ek Type, under the SIL Open Font License (`public/fonts/OFL.txt`).
