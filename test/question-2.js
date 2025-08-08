import assert from "node:assert/strict";

/**
 *
 * @param {String} s string to type
 * @param {String} keypad a string of 9 digits where each group o 3 digits represets a row on the keypad
 * @returns
 */
function entryTime(s, keypad) {
  let digitPositions = {};

  for (let keypadIndex = 0; keypadIndex < keypad.length; keypadIndex++) {
    digitPositions[keypad[keypadIndex]] = {
      rowPosition: Math.floor(keypadIndex / 3),
      columnPosition: keypadIndex % 3,
    };
  }

  let totalTimeElapsed = 0;
  let previousDigit = s[0];

  for (let stringIndex = 1; stringIndex < s.length; stringIndex++) {
    let currentDigit = s[stringIndex];

    if (currentDigit == previousDigit) continue;

    let previousPosition = digitPositions[previousDigit];
    let currentPosition = digitPositions[currentDigit];

    let rowDifference = Math.abs(
      previousPosition.rowPosition - currentPosition.rowPosition
    );
    let columnDifference = Math.abs(
      previousPosition.columnPosition - currentPosition.columnPosition
    );

    totalTimeElapsed += rowDifference <= 1 && columnDifference <= 1 ? 1 : 2;

    previousDigit = currentDigit;
  }

  return totalTimeElapsed;
}

{
  const result = entryTime("5111", "752961348");
  const expected = 1;
  assert.deepStrictEqual(result, expected);
}
