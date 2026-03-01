# Control Flows

## If Else Statements

``` javascript
let age = 25

if (age >18){
	console.log("You can vote");
} else {
	console.log("You cannot vote");
}
```

``` javascript
let percent = 7.5

if (percent > 8){
	console.log("You can get any college!");
} else if(percent <8){
	console.log("You can get admission in our college");
} else if (percent < 5){
	console.log("Unfortunately you won't get admission in our college");
} else {
	console.log("Better Luck next Time");
}

```

## Switch Case:

``` javascript
switch (3){
	case 1:
		console.log("Hello from 1");
		break;
	case 2:
		console.log("Hello from 2");
		break;
	case 3:
		console.log("Hello from 3");
		break;
	default:
		console.log("Nothing got matched, Try Again :)");
}
```

## Easy Return

``` javascript

function getVal(val){
	if (val < 25) return "D";
	else if (val < 50) return "C";
	else if (val< 75) return "B";
	else return "A";
}
console.log("Grade:", getVal(74));

```

``` javascript
function rps(user, computer){
	if (user === computer ) return "draw";
	if (user === 'paper' && computer === 'rock') return 'user';
	if (user === 'rock' && computer === 'sci') return 'user';
	if (user === 'sci' && computer === 'paper') return 'user';
	return 'computer';
}

console.log(rps('sci', 'rock'));

```

``` javascript

function getGrade(score){
	let grader = (score >= 90 && score <=100) ? 'A' : (score >=80 && score <=89) ? 'B' : (score >= 70 && score <=79) ? 'B' : (score >= 60 && score <=69) ? 'C' : (score >= 33 && score <=59) ? 'D' : (score >= 0 && score <=32) ? 'Fail' : 'Invalid Marks';
	return 'Grade: '+ grader
}

console.log(getGrade(29));
console.log(getGrade(38));
console.log(getGrade(67));
console.log(getGrade(74));
console.log(getGrade(93));
console.log(getGrade(106));

```
