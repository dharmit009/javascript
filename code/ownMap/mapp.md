## Question:

Build Your Own map. Implement your own version of `Array.prototype.map`

**Requirements:**

1. Do NOT use `.map`
2. Pass value, index, and array to callback
3. Not mutate original array
4. Work with sparse arrays (holes)

**Example:**

```javascript
const arr = [1, , 3];

const result = myMap(arr, (value, index) => {
  return value * 2;
});

console.log(result);
```

**Few Pointers:** Ask yourself

1. Where is the loop? (map must iterate over the array).
2. Where is the new array being created? (The real map returns a new array).
3. Are you passing the correct arguments to the callback?
4. The callback must receive:
   - value
   - index
   - original array

5. What are you returning?

   > map must return the transformed array.

6. How are you handling sparse arrays?
   > You must not blindly loop — you need to think about holes.

**My Approach:**

**Code:**

```javascript
const arr = [1, , 3];

function myMap() {}

const result = myMap(arr, (value, index) => {
  return value * 2;
});

console.log(result);
```

**Output:**

```result
1
2
3
```
