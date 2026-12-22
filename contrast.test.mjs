import test from "node:test";
import assert from "node:assert/strict";
import { assess, samples } from "./contrast.mjs";
test("black and white reach the maximum in either direction", () => {
  for (const [a,b] of [["#000000","#ffffff"],["#FFFFFF","#000000"]]) assert.equal(assess(a,b).ratio,21);
});
test("equal shades have no contrast", () => assert.equal(assess("#888888","#888888").ratio,1));
test("use the unrounded result for a close call", () => {
  const result = assess("#777777","#ffffff");
  assert.equal(result.ratio.toFixed(1),"4.5");
  assert.equal(result.pass,false);
  assert.equal(assess("#777777","#ffffff",true).pass,true);
});
test("reject invalid color strings", () => {
  for (const ink of ["red","#abc","#ffffffff","000000"]) assert.throws(() => assess(ink,"#ffffff"));
});
test("three catalog pairs pass and the synthetic caption fails", () => {
  assert.deepEqual(samples.map(s => assess(s.ink,s.paper).pass),[true,true,true,false]);
});
