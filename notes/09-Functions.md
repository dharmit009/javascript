# Functions

## Syntax Of A Function

``` js
function functionName(parameters){
	<!-- ... code goes here ... -->
	return value;
}

functionName(arg1, args2);

```

> **Note:** functionName cannot be any programming languages keywords, it cannot be start with a number or symbol. 

## Function Expressions

``` javascript
let xyz = function(){
	console.log("Heyyyyy");
}

xyz();
xyz();
xyz();

```
```result
Heyyyyy
Heyyyyy
Heyyyyy
```
> **Note:** The variable name get sets as the function name in javascript. 

## Fat Arrow Function

### Syntax of Fat Arrow Function:

``` javascript

() => {
	... Your Code Goes Here ...
}

```
The `()` Parathesis represent something like fat stomach. The arrow represent the code block which it would run when called. This is the reason why it is known as "fat arrow functions".

**Example:**
``` javascript
let xyz = () => {
	console.log("Hello from fat arrow function");
}
xyz()
xyz()
```

```result
Hello from fat arrow function
Hello from fat arrow function
```

## Parameters Vs Arguments

```javascript

function dance(dancer){
	console.log(`${dancer} is dancing ... `)
}
dance("Horse")
dance("Goat")
dance("Crab")

```

```result
Horse is dancing ... 
Goat is dancing ... 
Crab is dancing ... 
```

## Default Parameters

```javascript
function add (v1=0, v2=0) {
	console.log(v1 + v2) 
}
add() 
add(1, 2) 
```

```result
0
3
```

## Rest / Spread Parameters

When you need to pass too many arguments that when we use rest / spread parameters which help us pass `n` number of values to our function. This values passed using `...` notation in javascript. 

Though there is a small difference between rest / spread parameters. if the `...` notation is used within function's parameter space then they are known as **rest operators**. Else if the `...` notation is used within an array or object then it would be known as **spread operator**.

**Let us look at an example for rest operator:**

``` javascript
function summer(...val){
	console.log(val);
}
function summer2(a,b,c,...val){
	console.log(`a: ${a}, b:${b}, c:${c}, val:${val}`);
}
summer(1,2,3,4,5,6)
summer2(1,2,3,4,5,6)
```

```result
[ 1, 2, 3, 4, 5, 6 ]
a: 1, b:2, c:3, val:4,5,6
```

## Return & Early Return

The `return` statement ends function execution and specifies a value to be returned to the function caller.

```javascript

function summer(...val){
	let sum = 0;
	for (let x=0; x<val.length; x++){
		sum += val[x];
	}
	return sum;
}

let result = summer(1,2,3,4);
console.log(`Output: ${result}`)
let out2 = summer(1,2,3,4,8,9,9);
console.log(`Output: ${out2}`)

```
```result
Output: 10
Output: 36
```

## First Class Functions

This are conceptual functions. In js, functions which can be treated as varibles. You can literally use them as values, pass it into functions and more. 

```javascript
let abc = function (){
	console.log('abcdefghijklmnopqrstuvwxyz');
}
abc()
```

```result
abcdefghijklmnopqrstuvwxyz
```

> **Note:** Wherever you can use values you can use a function as well. 

```javascript

function abc(val){
	val();
}

abc(function(){
	console.log('abcdefghijklmnopqrstuvwxyz');
})
abc(function(){console.log(123)})

```

```result
abcdefghijklmnopqrstuvwxyz
123
```

## Higher Order Functions

Functions which return a function or accept a function in it's parameter. 

```javascript

function abc(val){
	val();
} // This is an higher order function ... 

abc(function(){console.log("Hello")})

```
```result
Hello
```

```javascript

function abcd(){
	return function(){
		console.log("hello")
	}
} // This is your higher order function 

abcd()();
```

```result
hello
```

## Pure vs Impure Functions

Pure functions are functions which do not change or modify outside values are known as **Pure Functions** meaning functions which generally do not return anything. Whereas, Impure functions are functions which can change or modify outside variables. 

```javascript
// pure functions

function greet(){
	console.log("Hello, World");
}

```
```javascript
// impure functions
let a = 12;
function abc(){
	a++;
}
abc()
console.log(a)
```

```result
13
```

## Closures

`Closures` are functions which return a function and the returning function must use atleast one variable from the parent functions such functions are known as `Closures`.

```javascript
function xyz(){
	let a = 12
	return function(){
		console.log(a)
	}
}
let out = xyz();
out()
out()

```

```result
12
12
```

```javascript
function outer(){
	let count = 0;
	return function(){
		count++;
		console.log(count);
	}
}
let x = outer();
x();
x();

```

```result
1
2
```

## Lexical Scoping

```javascript

function abcd(){
	let a = 1;
	function defg(){
		let b = 2; 
		function hijk(){
			let c = 3;
			// a,b,c all variables are accessible 
			// this is known as lexical scoping 
		}
	}
}

```

## IIFE - Immediately Invoked Function Expression

```javascript
(function (){
	console.log("Hello")
})();
```

```result
Hello
```

## Hoisting

```javascript
abcd()

function abcd(){
	console.log("hello");
}

def() // referenceError as def is a function expression.
let def = function(){
	console.log("hello");
}

```
