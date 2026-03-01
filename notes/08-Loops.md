# Loops:
You create loops whenever you need to repeat anything. 

## For Loop
```javascript
// start point - ending point - how to go there
// then use for loop
for (let x=0; x<5; x++){
	console.log(x);
}
// 0 1 2 3 4
```

## While Loop
```javascript
// start point - if condition matches then stop - how to go there
// the ending point is unknown then use while loop
// stop when you recieve 'hello' from user as message.

// start
// while(end){
//  .. code .. 
//  .. change ..
// }

let x=0;
let y=0;
while(x<5){
	console.log(x)
	x++
}
while(y<5){
	console.log(1)
	y++
}
// 0 1 2 3 4
// 1 1 1 1 1
```

## Do-While Loop

The `do` section atleast runs one time. Before continuing further the `while` condition would be checked later on. Even if the condition mentioned with `while` is incorrect the `do` part will still run at least one time. 

```javascript

let x = 0;
do {
	console.log(x);
	++x;
} while(x<5)

```

## Break

```javascript

for (let x = 0; x < 10; x++){
	console.log(x);
	if (x===5){break;}
}
```
## Continue 

``` javascript
for (let x = 0; x < 10; x++){
	if (x===5){continue;}
	if (x===7){continue;}
	if (x===9){continue;}
	console.log(x);
}
```
