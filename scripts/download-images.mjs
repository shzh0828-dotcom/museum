import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

const root = new URL("..", import.meta.url);
const catalogPath = new URL("app/catalog.ts", root);
const pagePath = new URL("app/page.tsx", root);
const catalog = await readFile(catalogPath, "utf8");

const commonsUrl = (file) =>
  `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(file)}?width=1600`;

const museumSources = [];
const visualBlock = catalog.slice(
  catalog.indexOf("const museumVisualSources"),
  catalog.indexOf("export const museumVisuals"),
);
const museumPattern = /^\s*"([^"]+)": \{ imageUrl:(?:commons\("([^"]+)"\)|"([^"]+)")/gm;

for (const match of visualBlock.matchAll(museumPattern)) {
  const [, slug, commonsFile, directUrl] = match;
  const extension = ["site-first-cpc-congress", "shanghai-wood-culture-museum"].includes(slug)
    ? "png"
    : "jpg";
  museumSources.push({
    url: directUrl ?? commonsUrl(commonsFile),
    output: new URL(`public/images/museums/${slug}.${extension}`, root),
  });
}

const homepageSources = [
  {
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Museum%20East%2020241201.jpg?width=1800",
    file: "hero-shanghai-museum-east.jpg",
  },
  {
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Meseum%20East%20hall.jpg?width=1200",
    file: "shanghai-museum-east.jpg",
  },
  {
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Natural%20History%20Museum%20%28New%29%2002.JPG?width=1200",
    file: "shanghai-natural-history-museum.jpg",
  },
  {
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Appearance%20of%20west%20bund%20museum%20shanghai%2C%20June%202020.jpg?width=1200",
    file: "west-bund-museum.jpg",
  },
].map(({ url, file }) => ({ url, output: new URL(`public/images/home/${file}`, root) }));

const sources = [...museumSources, ...homepageSources];
if (museumSources.length !== 38 || sources.length !== 42) {
  throw new Error(`Expected 38 museum images and 42 total images, found ${museumSources.length} and ${sources.length}.`);
}

async function download({ url, output }) {
  try {
    if ((await stat(output)).size > 0) return `${basename(output.pathname)} (already present)`;
  } catch {}

  for (let attempt = 1; attempt <= 6; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 1800));
    const response = await fetch(url, {
      redirect: "follow",
      headers: {
        "User-Agent": "GuanJianMuseumGuide/1.0 (image archival; https://cnb.cool/ez1102/museum)",
      },
    });
    if (response.status === 429 && attempt < 6) {
      await new Promise((resolve) => setTimeout(resolve, attempt * 8000));
      continue;
    }
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.startsWith("image/")) throw new Error(`Not an image (${contentType}): ${url}`);
    await mkdir(dirname(output.pathname), { recursive: true });
    await writeFile(output, Buffer.from(await response.arrayBuffer()));
    return `${basename(output.pathname)} (${contentType})`;
  }
}

const failures = [];
for (const source of sources) {
  try {
    console.log(`Downloaded ${await download(source)}`);
  } catch (error) {
    failures.push(error.message);
    console.error(`Failed: ${error.message}`);
  }
}

if (failures.length) {
  throw new Error(`${failures.length} image download(s) failed.\n${failures.join("\n")}`);
}

console.log(`Saved all ${sources.length} images inside public/images.`);
