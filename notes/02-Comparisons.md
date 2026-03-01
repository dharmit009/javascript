## If and Else Loop:

```js
if (height > 6) {
  console.log("You are super tall!");
} else if (height > 4) {
  console.log("You are tall enough!");
} else {
  console.log("You are not tall enough!");
}

```

## Truthy and Falsy
A "truthy" value is a value that is considered true when encountered in a
Boolean context. In JavaScript, you don't need to explicitly convert a value to
a Boolean before using it in a conditional:

``` js
if ("hello") {
  console.log("hello is truthy");
}
if (42) {
  console.log("42 is truthy");
}
// hello is truthy
// 42 is truthy

```

A "falsy" value works the same way, but for values that evaluate to false:

```js
if (0) {
  console.log("0 is falsy");
}
if (null) {
  console.log("null is falsy");
}
if (undefined) {
  console.log("undefined is falsy");
}

```

> **Note:**
To find if the value is true or false to go browser console and enter the following:
> !!null        // Returns false 
> !!1           // Returns true

All the values which are 0, false, '', null, undefined, NaN, document.all represent false values. 

**Common truthy values include:**

- true
- 42 (any number that isn't 0)
- "hello" (any non-empty string)
- [] (an empty array)
- {} (an empty object)
- function() {} (an empty function)

**Common falsy values include:**

- false
- 0
- "" (an empty string)
- null
- undefined
- NaN (Not a Number)

## Nullish Coalescing

It's kinda crazy how much production JavaScript exists solely to handle cases where a value might be `null` or `undefined`. The nullish coalescing operator ?? is a way to handle these cases in a more concise manner. 


**Let us take a look at a example:**

```js 
let myName = null;
console.log(myName ?? "Anonymous"); // "Anonymous"

myName = "Lane";
console.log(myName ?? "Anonymous"); // "Lane"

```

> **Note:** 
> - If the value on the left of `??` is `null` or `undefined`, the value on the right is returned. 
> - Otherwise, the value on the left is returned. It's a way to set sane defaults for variables that might be empty.

## Typeof:

```js 
typeof 12      // number
typeof NaN     // number
typeof "Harsh" // string
typeof null    // object

```

## Type Coersion

```js
console.log("5" + 1); // returns 51
console.log("5" - 1); // returns 4 

```