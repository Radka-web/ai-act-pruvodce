/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Po `next build` (output: export): root index.html se přejmenuje na cs.html,
 * aby na obou doménách servíroval kořen host-based rewrite z vercel.json
 * (statický soubor na / by měl před rewritem přednost - viz oprava 19. 7.).
 */
const { renameSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const out = join(__dirname, "..", "out");
for (const [puvodni, nove] of [
  ["index.html", "cs.html"],
  ["index.txt", "cs.txt"],
]) {
  const zdroj = join(out, puvodni);
  const cil = join(out, nove);
  if (existsSync(zdroj)) {
    renameSync(zdroj, cil);
    console.log(`preskladat-out: ${puvodni} → ${nove}`);
  } else if (!existsSync(cil)) {
    throw new Error(`preskladat-out: ${puvodni} ani ${nove} nenalezeny`);
  }
}
