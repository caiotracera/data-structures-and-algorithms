import assert from "node:assert/strict";

/**
 * @param {number} steps the number of steps on the hike
 * @param {string} path a string describing the path, where D is downhill and U is uphill
 */
function countingValleys(steps, path) {
  let valleys = 0;
  let currentLevel = 0;

  for (let i = 0; i < steps; i++) {
    const currentStep = path[i];

    switch (currentStep) {
      case "U":
        currentLevel++;
        break;
      case "D":
        if (currentLevel === 0) {
          valleys++;
        }

        currentLevel--;

        break;
      default:
        break;
    }
  }

  return valleys;
}

{
  const result = countingValleys(8, "UDDDUDUU");
  const expected = 1;

  assert.deepStrictEqual(result, expected);
}

{
  const result = countingValleys(12, "DDUUDDUDUUUD");
  const expected = 2;

  assert.deepStrictEqual(result, expected);
}
