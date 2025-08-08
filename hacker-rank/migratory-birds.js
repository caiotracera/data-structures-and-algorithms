import assert from "node:assert/strict";

/**
 *
 * @param {Array} arr the types of birds sighted
 */
function migratoryBirds(arr) {
  const birds = new Map();
  let times = 1;
  let mostViewedType = arr[0];

  for (let i = 0; i < arr.length; i++) {
    const type = arr[i];

    if (!birds.get(type)) {
      birds.set(type, 1);
      continue;
    }

    if (birds.get(type)) {
      const newAmountOfTimes = birds.get(type) + 1;
      birds.set(type, newAmountOfTimes);

      if (times < newAmountOfTimes) {
        times = newAmountOfTimes;
        mostViewedType = type;
      }

      if (times === newAmountOfTimes) {
        mostViewedType = mostViewedType < type ? mostViewedType : type;
      }
    }
  }

  return mostViewedType;
}

{
  const result = migratoryBirds([1, 4, 4, 4, 5, 3]);
  const expected = 4;
  assert.deepStrictEqual(result, expected);
}

{
  const result = migratoryBirds([1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4]);
  const expected = 3;
  assert.deepStrictEqual(result, expected);
}
