import assert from "node:assert/strict";

/**
 *
 * @param {Array<string>} text
 */
function funWithAnagrams(text) {
  let seenAnagramSignatures = new Set();
  let uniqueWords = [];

  for (let wordIndex = 0; wordIndex < text.length; wordIndex++) {
    let currentWord = text[wordIndex];
    let anagramSignature = currentWord.split("").sort().join("");

    if (!seenAnagramSignatures.has(anagramSignature)) {
      seenAnagramSignatures.add(anagramSignature);
      uniqueWords.push(currentWord);
    }
  }

  return uniqueWords.sort();
}

{
  const result = funWithAnagrams(["code", "doce", "ecod", "framer", "frame"]);
  const expected = ["code", "frame", "framer"];
  assert.deepStrictEqual(result, expected);
}

{
  const result = funWithAnagrams(["code", "aaagmnrs", "anagrams", "doce"]);
  const expected = ["aaagmnrs", "code"];
  assert.deepStrictEqual(result, expected);
}
