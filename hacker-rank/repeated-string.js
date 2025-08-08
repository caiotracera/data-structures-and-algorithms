import assert from "node:assert/strict";

/**
 *
 * @param {string} s a string to repeat
 * @param {number} n the number of characters to consider
 */
function repeatedString(s, n) {
  const countAInString = s.split("").filter((char) => char === "a").length;

  const fullRepeats = Math.floor(n / s.length);

  const remainingChars = n % s.length;

  let total = fullRepeats * countAInString;

  for (let i = 0; i < remainingChars; i++) {
    if (s[i] === "a") {
      total++;
    }
  }

  return total;
}

{
  const result = repeatedString("aba", 10);
  const expected = 7;
  assert.deepStrictEqual(result, expected);
}

{
  const result = repeatedString("a", 1000000000000);
  const expected = 1000000000000;
  assert.deepStrictEqual(result, expected);
}
