## Even Numbers till 20
``` javascript
for (let i=1; i<=20;i++){
	if (i%2===0){
		console.log(i);
	}
}

```

## Odd Numbers till 15
``` javascript
let i = 0;
while (i<=15){
	if(i%2===1){
		console.log(i);
	}
	++i;
}
```

## Multiplication Table

```javascript
let table = 5
for (let i = 1; i<11 ; i++){
	console.log(`${table} x ${i} = ${table * i}`);
}

```

## Sum of First 100 natural numbers

```javascript

let counter = 0;
for (let x = 0; x<101; x++){counter+=x}
console.log(counter);

```

## Divisible by 3 till 50
```javascript
for (let x =1; x<51; x++){
	if (x%3===0){console.log(x)};
}
```

## User Input in JS

```javascript

let value = prompt("Give a number: ");

for (let i=0; i<=value; i++){
	if (value % 2===0){
		console.log(`${value} is even`);
	} else{
		console.log(`${value} is odd`);
	}
}

```

## Question Bank 1:

Q1: Stop at First Multiple of 7. Write a loop from 1 to 100 that: Prints each
number Stops completely when it finds the first number divisible by 7

```javascript

for (let x = 1; x<101; x++){
	console.log(x)
	if (x % 7 ===0){
		break;
	}
}

```

## Question Bank 2

Q2: Skip Multiples of 3. Write a loop from 1 to 20 that:
* Skips numbers divisible by 3.
* Prints all others
* Use continue

**Expected output:**
> 1 2 4 5 7 8 10 11 ... (no 3, 6, 9, etc.)

``` javascript

for (let x=0; x<21; x++){
	if (x % 3 === 0){continue}console.log(x);
}

```

## Question Bank 3

Print first 5 odd numbers only 

``` javascript
let odder = 0;
for(x=1; x<101; x++){
	if(x%2==1 && odder != 5){console.log(x); odder +=1};
}

```
