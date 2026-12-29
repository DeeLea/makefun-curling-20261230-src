import { cpSync, mkdirSync, writeFileSync, existsSync } from "fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync("game", out + "/game", { recursive: true });
if (existsSync("screenshots")) cpSync("screenshots", out + "/screenshots", { recursive: true });
writeFileSync(out + "/dossier.json", JSON.stringify({
  title: "House Call Curling",
  description: "Top-down curling vs CPU: aim with mouse, hold Space to charge, sweep to reduce friction, 4 ends, hammer and score on screen.",
  entry: "game/index.html", controls: "Mouse aim, Space charge/release, mouse sweep"
}, null, 2));
