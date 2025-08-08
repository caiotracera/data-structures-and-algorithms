import assert from "node:assert/strict";

/**
 *
 * @param {Array} array characters array
 */
function firstRecurringCharacter(array) {
  const seen = new Set();

  for (let i = 0; i < array.length; i++) {
    const number = array[i];

    if (seen.has(number)) {
      return number;
    }

    if (!seen.has(number)) {
      seen.add(number);
    }
  }

  return;
}

{
  const result = firstRecurringCharacter([2, 5, 1, 2, 3, 5, 1, 2, 4]);
  const expected = 2;
  assert.deepStrictEqual(result, expected);
}

{
  const result = firstRecurringCharacter([2, 1, 1, 2, 3, 5, 1, 2, 4]);
  const expected = 1;
  assert.deepStrictEqual(result, expected);
}

{
  const result = firstRecurringCharacter([2, 3, 4, 5]);
  const expected = undefined;
  assert.deepStrictEqual(result, expected);
}
