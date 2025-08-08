import assert from "node:assert/strict";

/**
 *
 * @param {Array<string>} picture An array of strings where each string represents one row of the picture to be painted
 */
function strokesRequired(picture) {
  if (!picture.length) return 0;

  const visited = new Set();
  let strokes = 0;
  const rows = picture.length;
  const cols = picture[0].length;
  const total = rows * cols;

  for (let i = 0; i < total; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const key = row + "," + col;
    if (visited.has(key)) continue;

    strokes++;
    const char = picture[row][col];
    const stack = [[row, col]];

    while (stack.length) {
      const [row, col] = stack.pop();
      const posKey = row + "," + col;
      if (visited.has(posKey)) continue;
      visited.add(posKey);

      if (
        row > 0 &&
        picture[row - 1][col] === char &&
        !visited.has(row - 1 + "," + col)
      )
        stack.push([row - 1, col]);
      if (
        row < rows - 1 &&
        picture[row + 1][col] === char &&
        !visited.has(row + 1 + "," + col)
      )
        stack.push([row + 1, col]);
      if (
        col > 0 &&
        picture[row][col - 1] === char &&
        !visited.has(row + "," + (col - 1))
      )
        stack.push([row, col - 1]);
      if (
        col < cols - 1 &&
        picture[row][col + 1] === char &&
        !visited.has(row + "," + (col + 1))
      )
        stack.push([row, col + 1]);
    }
  }

  return strokes;
}

{
  const result = strokesRequired(["aaaba", "ababa", "aaaca"]);
  const expected = 5;
  assert.deepStrictEqual(result, expected);
}

{
  const result = strokesRequired(["bbba", "abba", "acaa", "aaac"]);
  const expected = 4;
  assert.deepStrictEqual(result, expected);
}

{
  const result = strokesRequired(["abbcaccbb"]);
  const expected = 6;
  assert.deepStrictEqual(result, expected);
}
