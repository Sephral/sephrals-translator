import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import test from "node:test";
import {translatorTips} from "../scripts/translator-tips.mjs";

const read = async file => JSON.parse(await readFile(new URL(`../lang/${file}.json`, import.meta.url), "utf8"));
const tips = translatorTips();
const lookup = (lang, key) => key.split(".").reduce((node, part) => node?.[part], lang);

test("every tip has an English and a German text of at most 140 characters", async () => {
  assert.ok(tips.length >= 3);
  for ( const lang of [await read("en"), await read("de")] ) {
    for ( const tip of tips ) {
      const text = lookup(lang, tip.text);
      assert.equal(typeof text, "string", tip.text);
      assert.ok(text.length <= 140, `${tip.text} has ${text.length} characters`);
      assert.ok(!/;| - | – | — /.test(text), tip.text);
    }
  }
});

test("tip keys are unique and each one is marked used where the feature runs", async () => {
  assert.equal(new Set(tips.map(tip => tip.key)).size, tips.length);
  let source = "";
  for ( const file of ["translator-app.mjs", "open.mjs"] ) source += await readFile(new URL(`../scripts/${file}`, import.meta.url), "utf8");
  for ( const tip of tips ) assert.ok(source.includes(`tipUsed(MODULE_ID, "${tip.key}")`), tip.key);
});
