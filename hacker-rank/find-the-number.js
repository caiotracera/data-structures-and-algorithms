import assert from "node:assert/strict";

/**
 *
 * @param {array} arr
 * @param {number} k
 */
function findNumber(arr, k) {
  for (let i = 0; i < arr.length; i++) {
    const currentNumber = arr[i];

    if (currentNumber === k) {
      return "YES";
    }
  }

  return "NO";
}

{
  const result = findNumber([1, 2, 3, 4, 5], 1);
  const expected = "YES";
  assert.deepStrictEqual(result, expected);
}
