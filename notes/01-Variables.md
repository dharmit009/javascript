# Variables

The main difference between `var` and `let` is that var is a function scoped variable. Whereas, let is a block scoped variable. 

```
var age = 18
let age2 = 19

```

> **Note:** Use `let` as much as possible as it is more secure for most things except wherever you need constant value in that case you will use `const` variable.

## Function Scoped Variables

```
if (true) {
	var age = 43;
}
console.log(age); // returns 43

```

> **Note:** The `var` keyword in js looks up for function keyword above and is accessible within that scope. But incase, it does not find a function keyword above then it is treated as global variable. 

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

## Temporal Dead Zone

**Example 1:** 
```js
console.log(a); // a is not defined.

```

**Example 2:** 
```js
console.log(a); // a cannot be accessed before initialization. This is known as TDZ.
let a = 12

```
**Example 3:** 
```js
console.log(a); // a = undefined variable get's hoist 
var a = 12
console.log(a); // a = 12

```

## Hoisting

One variable when declared in js, The varialbe gets divided into 2 parts one is declaration and another is initialization. The declaration parts goes on the above side of the code, whereas the initialization goes to the bottom of the code. 

``` js 
var a = 12 

// equvivalent to 
var a = undefined 			// this goes above the main code. 
console.log(a);				// undefined 
a = 12						// this stays at the bottom of the code. 
```

### Impact per type
var --> hoist --> undefined
let --> hoist --> ReferenceError: Not Initialized Error
const --> hoist --> ReferenceError: Not Initialized Error
