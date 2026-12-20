/* Share images (og:image) for the product landing pages.

   Each image is the page's own hero, rendered from the running site: the
   Pinggy logo, the h1 and the lead on the left, the demo on the right in
   its end state (reduced motion draws it at load), or in the state STATE
   below sets for that page. The navbar, the
   install card, the bullet points and the product strip are hidden, so
   the card reads at a glance. Output: static/assets/og/<slug>.jpg,
   2400 x 1260 (1200 x 630 at 2x, like the site's default share image),
   set as `og_image` in each page's front matter.

   Run it after a change to a page's hero or demo:

     hugo server                      # in one terminal (localhost:1313)
     cd scripts/og-images
     npx -y -p playwright sh -c 'NODE_PATH="$(dirname "$(command -v playwright)")/.." node render.cjs'

   Pass slugs to render only some: node render.cjs iot-remote-access */
const path = require("path");
const { chromium } = require("playwright");

const SITE = process.env.SITE || "http://localhost:1313";
const OUT = path.join(__dirname, "../../static/assets/og");
const PAGES = ["remote-terminal", "ai-computer-control", "iot-remote-access", "remote-file-management"];

/* A page's demo can be set to another state than its end state, when that
   one tells the page's story better in a still. */
const STATE = {
  /* IoT: the browser on greenhouse-pi's Overview (its CPU and memory
     meters and facts) instead of its web page, with the live wire from
     that device through Pinggy into the browser. */
  "iot-remote-access": () => {
    const demo = document.querySelector(".iotdemo");
    demo.classList.remove("is-web", "is-tun", "is-tun-on", "is-term");
    demo.classList.add("is-dev", "is-f1", "is-fh");
  },
};

const CSS = `
  .navbar, .hero__points, .hero__launch, .prodnav { display: none !important; }
  body { padding-top: 0 !important; }
  main.frame { margin-top: 0 !important; border: 0 !important; }
  main.frame > .hero { border: 0 !important; }
  main.frame > .hero ~ * { display: none !important; }
  .hero--split {
    min-height: 630px;
    align-content: center;
    padding: 0 var(--space-8) !important;
  }
  .hero__copy > :not(.og-logo) { animation: none !important; }
  /* The logo file has 7px of air on its left: pull it onto the h1's edge. */
  .og-logo { display: block; height: 34px; width: auto; margin: 0 0 var(--space-6) -7px; }
  .hero__copy #lead2 { margin-bottom: 0; }
`;

(async () => {
  const slugs = process.argv.slice(2).length ? process.argv.slice(2) : PAGES;
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const slug of slugs) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
    await page.goto(`${SITE}/${slug}/`, { waitUntil: "load" });
    await page.addStyleTag({ content: CSS });
    await page.evaluate(() => {
      const logo = document.createElement("img");
      logo.src = "/assets/pinggy_logo.webp";
      logo.alt = "";
      logo.className = "og-logo";
      document.querySelector(".hero__copy").prepend(logo);
      window.scrollTo(0, 0);
    });
    if (STATE[slug]) await page.evaluate(STATE[slug]);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);
    const top = await page.evaluate(() => document.querySelector(".hero").getBoundingClientRect().top + scrollY);
    await page.screenshot({
      path: path.join(OUT, `${slug}.jpg`),
      type: "jpeg",
      quality: 88,
      clip: { x: 0, y: top, width: 1200, height: 630 },
      fullPage: true,
    });
    console.log(`${slug}.jpg`);
    await page.close();
  }
  await browser.close();
})();
