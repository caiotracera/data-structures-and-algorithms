import assert from "node:assert/strict";

/**
 * @param {array} c an array of binary integers
 */
function jumpingOnClouds(c) {
  let total = 0;

  for (let i = 0; i < c.length - 1; i++) {
    const currentCloud = c[i];

    if (currentCloud === 1) continue;

    if (c[i + 2] === 0) {
      i++;
    }

    total++;
  }

  return total;
}

{
  const result = jumpingOnClouds([0, 0, 1, 0, 0, 1, 0]);
  const expected = 4;
  assert.deepStrictEqual(result, expected);
}

{
  const result = jumpingOnClouds([0, 0, 0, 1, 0, 0]);
  const expected = 3;
  assert.deepStrictEqual(result, expected);
}

{
  const result = jumpingOnClouds([0, 0, 0, 0, 1, 0]);
  const expected = 3;
  assert.deepStrictEqual(result, expected);
}
