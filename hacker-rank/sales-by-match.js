import assert from "node:assert/strict";

/**
 *
 * @param {number} n number of socks in the pile
 * @param {array} ar array of socks
 * @returns number of pairs
 */
function sockMerchant(n, ar) {
  const socks = new Set();
  let pairs = 0;

  for (let i = 0; i < ar.length; i++) {
    const currentSock = ar[i];

    if (!socks.has(currentSock)) {
      socks.add(currentSock);
      continue;
    }

    if (socks.has(currentSock)) {
      socks.delete(currentSock);
      pairs++;
    }
  }

  return pairs;
}

{
  const result = sockMerchant(7, [1, 2, 1, 2, 1, 3, 2]);
  const expected = 2;

  assert.deepStrictEqual(result, expected);
}

{
  const result = sockMerchant(9, [10, 20, 20, 10, 10, 30, 50, 10, 20]);
  const expected = 3;

  assert.deepStrictEqual(result, expected);
}
