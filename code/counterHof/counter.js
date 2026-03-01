function counter(){
	let count = 0;
	return function(){
		return count++;
	}
}

let counter1 = counter();
let counter2 = counter();

console.log(`Typeof Counter1: ${typeof counter1}`);
console.log(`Typeof Counter2: ${typeof counter2}`);

console.log(counter1());
console.log(counter1());
console.log(counter1());
console.log(counter1());
console.log(counter1());
console.log(counter1());

console.log(counter2());
console.log(counter2());
console.log(counter2());
console.log(counter2());
