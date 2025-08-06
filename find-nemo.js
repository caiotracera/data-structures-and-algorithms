import assert from "node:assert/strict";

function findNemo(array) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === "nemo") {
      return true;
    }
  }

  return false;
}

{
  const sea = ["nemo"];
  const result = findNemo(sea);
  const expected = true;

  assert.deepStrictEqual(result, expected);
}

{
  const sea = ["dory", "merlin"];
  const result = findNemo(sea);
  const expected = false;

  assert.deepStrictEqual(result, expected);
}

{
  const sea = ["dory", "nemo", "merlin"];
  const result = findNemo(sea);
  const expected = true;

  assert.deepStrictEqual(result, expected);
}
