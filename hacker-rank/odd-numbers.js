import assert from "node:assert/strict";

function oddNumbers(l, r) {
  const result = [];

  for (let i = l; i <= r; i++) {
    if (i % 2 !== 0) result.push(i);
  }

  return result;
}

{
  const result = oddNumbers(2, 5);
  const expected = [3, 5];
  assert.deepStrictEqual(result, expected);
}

{
  const result = oddNumbers(3, 9);
  const expected = [3, 5, 7, 9];
  assert.deepStrictEqual(result, expected);
}
