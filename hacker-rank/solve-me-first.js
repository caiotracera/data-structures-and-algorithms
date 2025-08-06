import assert from "node:assert/strict";

function solveMeFirst(a, b) {
  return a + b;
}

{
  const result = solveMeFirst(7, 3);
  const expected = 10;
  assert.deepStrictEqual(result, expected);
}

{
  const result = solveMeFirst(2, 3);
  const expected = 5;
  assert.deepStrictEqual(result, expected);
}
