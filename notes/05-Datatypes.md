# Data Types:

There are many types of data each data is divided into 2 categories: primitive and references. 

## Primitives

Primitives are values which provide you a reall copy of the value. 
Some of the primitive data types are as follows:
1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Symbol
7. Bigint


```js
let a = 12 
let b = a; 

console.log("a: ", a);			// a = 12 
console.log("b: ", b);			// b = 12
a = a + 2
console.log("a: ", a);			// a = 14 
console.log("b: ", b);			// b = 12

```

> **Note:** Primitives can directly be copied. 

## Strings
There are three ways to create a string in javascript here are those:
'' - Single quotes
"" - Double quotes
`` - Backticks

## Number

12 - number 
12.3 - number

## Boolean

let a = true; 
let b = false; 

## Null
Null is a no value which is delebriately provided by the programmer to the program. This is done is case you want to later update the value but for now you need to set it to nothing.

let selectedStudent = null;

## Undefined
You declared a variable but you did not initialize any value then it sets to undefined. This type is typically provided by the javascript engine. 

```js
let a;
console.log(a) 		// undefined. 
```

## Symbol
Symbol creates is a unique immutable value. In future we might use some libraries, in which there might be some fields in the library which conflict with our fields from our program and it updates our original fields. 

```js
let sheryjs = {
	uid: 12, 				// this added by you ....
	model: "harsh"
}

sheryjs.uid = 1; 			// your code overrides the upper value ...

```

This is where symbol comes in:

```js
let u1 = Symbol("uid");
let u2 = Symbol("uid");


console.log(u1 === u2) 		// false.

```

```js
let person = {
	uid: 1, 
	name: "harsh",
	age: 12, 
	email: "harsh@test.com",
};

console.log(person);
let u1 = Symbol("uid");
person[uid] = 12;
console.log(person);

```
## Bigint

This is the biggest number you can store within `number` data type. If you do any futher calculation than this MAX_SAFE_INTEGER it start to hallucinate and cause calculation errors.

```js
console.log(Number.MAX_SAFE_INTEGER);
let a = 123n; 							// n represents Bigint
```

## References

References are data type which **do not** provide real copy of the variable but they provide reference of the parent.
// [] {} ()

1. Array
2. Object
3. Functions

```js
let a = [1,2,3];
let b = a; 

console.log("a: ", a) // [1, 2, 3]
console.log("b: ", b) // [1, 2, 3]

b.pop();
console.log("a: ", a) // [1, 2]
console.log("b: ", b) // [1, 2]
```

## Dynamic Typing

Javascript allows you to use different types of data type in the same variable. 

``` c
int a = 10;
a = true 		// this cannot be done ... as the data type has been declared as int.

```

```js 
let a = 10;
a = true  		// Still works in js ...
```