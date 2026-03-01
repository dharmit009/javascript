const assert = require("assert");
const myMap = require("myMap");

function arraysEqualWithHoles(a, b) {
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    const aHas = Object.prototype.hasOwnProperty.call(a, i);
    const bHas = Object.prototype.hasOwnProperty.call(b, i);

    if (aHas !== bHas) return false;
    if (aHas && a[i] !== b[i]) return false;
  }

  return true;
}

console.log("Running tests...");

// 1️⃣ Basic transformation
{
  const result = myMap([1, 2, 3], (x) => x * 2);
  assert.deepStrictEqual(result, [2, 4, 6]);
}

// 2️⃣ Should not mutate original array
{
  const original = [1, 2, 3];
  myMap(original, (x) => x * 2);
  assert.deepStrictEqual(original, [1, 2, 3]);
}

// 3️⃣ Callback receives (value, index, array)
{
  const arr = [10, 20];
  const result = myMap(arr, (value, index, array) => {
    return value + index + array.length;
  });

  assert.deepStrictEqual(result, [12, 23]);
}

// 4️⃣ Sparse array handling (must preserve holes)
{
  const arr = [1, , 3]; // hole at index 1
  const result = myMap(arr, (x) => x * 2);

  const expected = [2, , 6];

  if (!arraysEqualWithHoles(result, expected)) {
    throw new Error("Sparse array test failed");
  }
}

// 5️⃣ Empty array
{
  const result = myMap([], (x) => x * 2);
  assert.deepStrictEqual(result, []);
}

// 6️⃣ Callback returning undefined
{
  const result = myMap([1, 2], () => undefined);
  assert.deepStrictEqual(result, [undefined, undefined]);
}

console.log("All tests passed.");
