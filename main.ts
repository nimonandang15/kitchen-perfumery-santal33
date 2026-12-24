import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Santal-33-inspired perfume, 30.00 g at 20%
On a 0.01 g scale: concentrate 6.00 g + 96% perfumer's ethanol 24.00 g.

TOP (0.60 g): cardamom oil 0.36 g; violet leaf absolute 0.12 g; black pepper oil 0.12 g.
HEART (1.50 g): alpha-isomethyl ionone 0.72 g; methyl ionone 0.36 g; cypriol/papyrus oil 0.24 g; orris butter 10% 0.18 g.
BASE (3.90 g): Australian sandalwood 1.56 g; Polysantol 0.72 g; Virginia cedarwood 0.54 g; ambroxan 10% in DPG 0.48 g; leather accord 0.36 g; galaxolide 50% 0.24 g.

Method: in a glass beaker weigh base, heart, then top; stir 2 min until clear. Add alcohol slowly, stir, funnel into a dark spray bottle; label date + 20%.
Macerate cool/dark 4 weeks, shaking daily in week 1, then weekly. Rest 48 h; coffee-filter only if sediment forms.

Safety: patch-test one spray inside the elbow, wait 24-48 h; stop if it itches/burns/reddens. Flammable: keep from flame, eyes, broken skin, children; never ingest. Check supplier SDS/IFRA limits before scaling.`;

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${out}`);
