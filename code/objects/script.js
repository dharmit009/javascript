// var, let, const - line by line comparision

// var adds the variable in window ... 
// all the variables created using var are function scoped. 
// you can redeclare and reinitialize it later at any time. 
var a = 'A'
console.log("var A: ", a)
a = 'B'
console.log("var A: ", a)
var a = 'C'
console.log("var A: ", a)

let b = 'A'
console.log("let b: ", b)
b = 'B'
console.log("let b: ", b)

const c = 14;
console.log("c: ", c)
// c = 13; 						// not appreciated style of code but it still works!
// console.log("c: ", c) 

let value = prompt("Give a number: ");

for (let i=1; i<=value; i++){
	if (i % 2===0){
		console.log(`${i} is even`);
	} else{
		console.log(`${i} is odd`);
	}
}