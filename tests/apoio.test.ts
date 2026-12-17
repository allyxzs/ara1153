
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, grafico, plan, priority } from "../src/apoio.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo plan groups", () => {
  const d = demo();
  assert.deepEqual(d.today, ["Pick up medication"]);
  assert.deepEqual(d.this_week, ["Weekly shopping", "Fix loose handrail"]);
  assert.deepEqual(d.later, ["Organize photo albums"]);
});
test("priority favors urgent low effort", () => {
  assert.ok(priority({ title: "a", urgency: 5, effort: 1, dueDays: 0 }) > priority({ title: "b", urgency: 1, effort: 3, dueDays: 9 }));
});
test("empty plan", () => { assert.deepEqual(plan([]).today, []); });
test("grafico deterministic", () => { assert.equal(grafico(), grafico()); assert.ok(grafico().includes("today")); });
test("trilingual page", () => {
  for (const s of ["Senior Support", "Apoio de Idosos", "Apoyo a Mayores", "localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGINA.includes(s), s);
  const m = PAGINA.match(/const I18N=(\{.*?\});\nconst EXAMPLE/s);
  assert.ok(m);
  const i18n = JSON.parse(m[1]);
  const keys = Object.keys(i18n.en).sort();
  assert.deepEqual(Object.keys(i18n.pt).sort(), keys);
  assert.deepEqual(Object.keys(i18n.es).sort(), keys);
});
test("readmes link and disclaimer", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf8").includes("não substitui"));
  assert.ok(readFileSync(new URL("../README.es.md", import.meta.url), "utf8").includes("no sustituye"));
});
