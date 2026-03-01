// Discount Calculator 

function discounter(value, percent){
	let discount = value * (percent / 100);
	return function(){
		let finalAmount = value - discount
		console.log("Price: ", value);
		console.log(`Discount(${percent}%): -${discount}`);
		console.log(`--------------------------------------`);
		console.log(`Final Price: ${finalAmount}`);
		return finalAmount;
	}
}

discounter(100,10)();

// Result
// Price:  100
// Discount(10%): -10
// --------------------------------------
// Final Price: 90
