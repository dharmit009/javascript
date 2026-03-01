## Functions:

```js
// function declaration
function getSum(a, b) {
  return a + b;
}

// function call
const result = getSum(60, 9);

console.log(result); // 69
```

### Functions Hoisting:

JavaScript Hoisting refers to the process whereby the interpreter appears to move the declaration of functions, variables, classes, or imports to the top of their scope, prior to execution of the code.

Due to which we can call function anywhere in the file before even declaring it. 

**Example:**

```js
console.log(getLabel(3)); // prints 'awful'

function getLabel(numStars) {
  if (numStars > 7) {
    return "great";
  } else if (numStars > 3) {
    return "okay";
  } else {
    return "awful";
  }
}

```

## Fruitful functions:

Fruitful functions are referred to functions which returns a value back when called. Unlike Python, in javascript you can only `return` one value from a function. 

```js
let a = 'jane'
let b = 'doe'

namer(a, b); // jane doe 

function namer(str1, str2){
	return str1 + str2 
}

function getUser() {
  return "name@domain.com", 21, "active";
  // DON'T DO THIS
  // it only returns 'active'
}

```

> **Note:** AGAIN, JAVASCRIPT CAN ONLY RETURN ONE VALUE FROM A FUNCTION! You cannot return multiple values in javascript.

## Functions As Values:

JavaScript supports first-class and higher-order functions, which are just fancy ways of saying "functions as values". Functions can be treated like any other data type—such as numbers and strings and booleans. Let's assume we have two simple functions:

```js
function add(x, y) {
  return x + y;
}

function mul(x, y) {
  return x * y;
}

```

We can create a new aggregate function that accepts a function as its 4th argument:

```js
function aggregate(a, b, c, arithmetic) {
  const firstResult = arithmetic(a, b);
  const secondResult = arithmetic(firstResult, c);
  return secondResult;
}

```

It calls the given arithmetic function (which could be add or mul, or any other function that accepts two parameters and returns a number) and applies it to three inputs instead of two. It can be used like this:

```js
function main() {
  const sum = aggregate(2, 3, 4, add); // sum is 9
  const product = aggregate(2, 3, 4, mul); // product is 24
}

```

## Anonymous Functions:
Anonymous functions are true to form in that they have no name. They're useful when defining a function that will only be used once or to create a quick closure.

Let's say we have a function conversions that accepts another function, converter as input:

```js
function conversions(converter, x, y, z) {
  const convertedX = converter(x);
  const convertedY = converter(y);
  const convertedZ = converter(z);
  console.log(convertedX, convertedY, convertedZ);
}

```

We could define a function normally and then pass it in by name... but if we only want to use it in this one place, we can define it inline as an anonymous function:

```js
// using a named function
function double(a) {
  return a + a;
}
conversions(double, 1, 2, 3); // 2 4 6
```

```js
// using an anonymous function
conversions( function (a) { return a + a; },
  1, 2, 3,
);

// 2 4 6

```

## SCOPE:

Scope in JavaScript defines where variables and functions are accessible in your code, and it can behave differently depending on the environment (such as a browser or Node.js). There are four levels, from highest to lowest:

### Global Scope:

Variables declared globally have the highest level of scope and can be accessed from anywhere in your code. In browsers, global variables are properties of the window object. For example, window.myGlobalVar = 'hello world' defines a global variable.

In Node.js, global variables are properties of the global object: global.myGlobalVar = 'hello world'.

### Module Scope:
In ES modules (both in Node.js and modern browsers), variables declared at the top level of a module are scoped to that module. They are not added to the global scope.

In the browser, using `<script type="module">` creates a module scope for that script.

### Function Scope:
Variables declared with var (we try to avoid this) are limited to the function scope. They are accessible only within that function and any nested functions.

### Block Scope:
ES6 introduced block scope with the let and const keywords. A block is typically defined by curly braces {}, like in if statements, loops, and other blocks of code.

Variables declared with let and const are confined to their block, making them more predictable and reducing the chances of accidental variable hoisting.

## Passing By Value

Variables in JavaScript are typically passed by value (except for objects and arrays, which we'll talk about later and are passed by reference). "Pass by value" means that when a variable is passed into a function, that function receives a copy of the variable. The function is unable to mutate the caller's original data.

```js
let x = 5;
increment(x);
console.log(x); // 5

function increment(x) {
  x++;
  console.log(x); // 6
}
```

## 