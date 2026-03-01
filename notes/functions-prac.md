

```javascript

function getScore(...scores){
	let total = 0;
	scores.forEach(function(val){
		total += val;
	})
	return total
}
console.log(getScore(10,20,30,40))

```

```result
100
```

## Fix the following function using Early Return

```javascript

function checkAge(age){
	if (age<18){
		console.log("Too Young");
	} else {
		console.log("Allowed");
	}
}

```

**My Solution:**
``` javascript

function checkAge(age){
	if (age<18) return "Too Young";
	return "Allowed";
}
console.log(checkAge(23));
```

```result
Allowed
```

Question: Assign a function to a variable

```javascript

let abc = function(){
	console.log("hello");
}
abc()

```

```result
hello
```

Question: Pass a function to another function and execute it. 

```javascript

function abc(newFunc){
	newFunc();
	newFunc();
	return newFunc();
}

let xyz = function(){console.log("Hello")};
abc(xyz);
console.log(typeof xyz);

```

```result
Hello
Hello
Hello
function
```

**Question:** Convert the following function to pure function. 

```js
let total = 0;
function addToTotal(num){
	total += num;
}
```

**My Solution:**
```js
let total = 0;
function addToTotal(num){
	let newtotal = 0;
	newtotal += num;
}
```

Question: Convert the following function into an IIFE.

```javascript

(function(){
	console.log("Initialized");
})();

```

```result
Initialized
```