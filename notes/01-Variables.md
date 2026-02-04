# Variables

The main difference between `var` and `let` is that var is a function scoped variable. Whereas, let is a block scoped variable. 

```
var age = 18
let age2 = 19

```

## Function Scoped Variables

```
if (true) {
	var age = 43;
}
console.log(age); // returns 43

```

## Block Scoped Variables:

```
if (true) {
	let age = 43;
}
console.log(age); // returns ReferenceError
```

# Comments

```
// This is a comment

/* 
This is a multiline comment
*/

```

## Undefined vs Undeclared vs Null

**Undefined:** Represents Absence Of Value. 
**Undeclared:** Represents The Variable Has Not Been Declared!
**Null:** Represents where you want nothing to be a value you use `null` explicitly. So similar to `undefined` but needs to be defined explicitly. 

``` js
let a;
let c = null;

console.log(a); // undefined
console.log(b); // undeclared

console.log(c); // null
console.log(typeof null); // object

```

## Formatted Strings

Just like python, In Javascript you can create a formatted strings using backticks (`). Let us take at an example:

```js 
let fname = "Walter"
let lname = "White"
let mess = `Full Name: ${fname} ${lname}`
console.log(mess);

```
