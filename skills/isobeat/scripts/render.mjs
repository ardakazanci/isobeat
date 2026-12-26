#!/usr/bin/env node
/**
 * node scripts/render.mjs <type> [--lang en|tr] [--variant name] [--theme auto|light|dark]
 *                         [--text words.json] [--id name] [--out file.svg]
 * node scripts/render.mjs --all --out folder    writes every type in both languages
 * node scripts/render.mjs --list            every type and the question it answers
 * node scripts/render.mjs <type> --words   the words of a type as JSON, ready to edit
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const names = readdirSync(join(root, "types")).filter(f => f.endsWith(".mjs")).map(f => f.slice(0, -4)).sort();
const load = name => import(join(root, "types", `${name}.mjs`));

function pickVariant(name, { variants }, variant) {
  if (variants && !variants.includes(variant)) throw new Error(`"${name}" needs --variant ${variants.join(" or --variant ")}`);
  if (!variants && variant) throw new Error(`"${name}" has no variants`);
}

export async function render(name, { lang = "en", variant, theme, id, words = {} } = {}) {
  if (!names.includes(name)) throw new Error(`Unknown type "${name}". Known types: ${names.join(", ")}`);
  const type = await load(name);
  const base = type.text[lang] ?? type.text.en;
  if (!type.text[lang] && !Object.keys(words).length) throw new Error(`"${name}" has no "${lang}" words. Translate the output of --words and pass it with --text.`);
  for (const [key, value] of Object.entries(words)) {
    if (!(key in base)) throw new Error(`"${name}" has no word "${key}". It has: ${Object.keys(base).join(", ")}`);
    if (Array.isArray(base[key]) && value.length !== base[key].length) throw new Error(`"${key}" needs exactly ${base[key].length} entries, one for each step of the animation`);
  }
  pickVariant(name, type, variant);
  id ??= ["ib", name, variant, lang].filter(Boolean).join("-");
  return type.scene({ ...base, ...words }, { id, variant }).toSVG({ theme });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = key => (args.includes(`--${key}`) ? args[args.indexOf(`--${key}`) + 1] : undefined);
  try {
    if (args.includes("--list")) for (const n of names) console.log(n.padEnd(20), (await load(n)).about);
    else if (args.includes("--all")) {
      for (const n of names)
        for (const lang of ["en", "tr"])
          for (const variant of (await load(n)).variants ?? [undefined]) {
            const file = join(opt("out") ?? "gallery", lang, `${[n, variant].filter(Boolean).join("-")}.svg`);
            mkdirSync(dirname(file), { recursive: true });
            writeFileSync(file, await render(n, { lang, variant }));
          }
    } else if (args.includes("--words")) {
      if (!names.includes(args[0])) throw new Error(`Unknown type "${args[0]}". Known types: ${names.join(", ")}`);
      const type = await load(args[0]);
      pickVariant(args[0], type, opt("variant"));
      const words = { ...(type.text[opt("lang")] ?? type.text.en) };
      for (const other of type.variants ?? []) if (other !== opt("variant")) delete words[other];
      console.log(JSON.stringify(words, null, 2));
    } else {
      const words = opt("text") ? JSON.parse(readFileSync(opt("text"), "utf8")) : {};
      const svg = await render(args[0], { lang: opt("lang"), variant: opt("variant"), theme: opt("theme"), id: opt("id"), words });
      const out = opt("out") ?? `${args[0]}.svg`;
      writeFileSync(out, svg);
      console.log(out);
    }
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
