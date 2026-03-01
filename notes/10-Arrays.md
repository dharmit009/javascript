## Arrays

In javascript, you have dynamic array's meaning it can hold multiple data types in a single list. Unline other programming languages which only allows us to hold one particular type of data. 

```js
let a = [10, true, false, 'Hello', 'world'];
let b = [1,2,3,4,5];
console.log("A: ", a);
console.log("B: ", b);
console.log("First Value Of A: ", a[0]);
console.log("First Value Of B: ", b[0]);
console.log("Last Value Of A: ", a[-1]);
console.log("Last Value Of B: ", b[-1]);

```

```markdown-runner
A:  [ 10, true, false, 'Hello', 'world' ]
B:  [ 1, 2, 3, 4, 5 ]
First Value Of A:  10
First Value Of B:  1
Last Value Of A:  undefined
Last Value Of B:  undefined
Last Value Of A:  undefined
Last Value Of B:  undefined
```

## Modification in Arrays

```javascript

let a = [1,2,3,4]
console.log(`A: ${a}`);
a[2] = 10;
console.log(`A: ${a}`);

```

```markdown-runner
A: 1,2,3,4
A: 1,2,10,4
```

## Methods in Arrays

```javascript
let a = [2,0,9,8,3,4,0]
console.log(`A: ${a}`);
a.push('8');
a.push('2');
a.push('5');
a.push('9');
console.log(`A: ${a}`);
a.pop();
console.log(`A: ${a}`);
a.pop(1);
console.log(`A: ${a}`);
a.pop(0); // just removes last element even when specified any particular index
console.log(`A: ${a}`);
a.shift();
console.log(`A: ${a}`);
a.shift(3); // just removes first element even when specified any particular index
console.log(`A: ${a}`);
a.unshift(3); // adds a element to the start of the array
console.log(`A: ${a}`);
a.unshift(9); // adds a element to the start of the array
console.log(`A: ${a}`);

```

```markdown-runner
A: 2,0,9,8,3,4,0
A: 2,0,9,8,3,4,0,8,2,5,9
A: 2,0,9,8,3,4,0,8,2,5
A: 2,0,9,8,3,4,0,8,2
A: 2,0,9,8,3,4,0,8
A: 0,9,8,3,4,0,8
A: 9,8,3,4,0,8
A: 3,9,8,3,4,0,8
A: 9,3,9,8,3,4,0,8
```

There are way too many methods to cover everything so let us look at some important one's. 

### Splice in Array's

```javascript

a = [0, 1, 2, 3, 4, 5];
console.log(`A: ${a}`);
a.splice(1, 3);
console.log("\nAfter a.splice(1, 3);");
console.log(`A: ${a}`);

```

```markdown-runner
A: 0,1,2,3,4,5

After a.splice(1, 3);
A: 0,4,5
```


### Slice in Array's

This does not change your array it creates a copy and it does not remove the last index.

```javascript

a = [0, 1, 2, 3, 4, 5];
console.log(`A: ${a}`);
a.slice(1);
console.log(`A: ${a}`);

let b = a;
console.log(`B: ${b}`);

b = a.slice(3, 5);
console.log(`B: ${b}`);

```

```markdown-runner
A: 0,1,2,3,4,5
A: 0,1,2,3,4,5
B: 0,1,2,3,4,5
B: 3,4
```

## Reverse Array

```javascript
let a = [2,0,9,8,3,4,0]
a.sort();
console.log(`A: ${a}`);
a.reverse();
console.log(`A: ${a}`);
```

```markdown-runner
A: 0,0,2,3,4,8,9
A: 9,8,4,3,2,0,0
```

## Map, Filter, Reduce

> **NOTE:** Whenever you apply Map, filter, reduce, and foreach on any array
> always remember it accepts a function. This function return values.


## ForEach

```javascript

let a = [2,0,9,8,3,4,0];
let b = [];

a.forEach(function(val){
  b.push(val + 1);
})

console.log(`A: ${a}`);
console.log(`B: ${b}`);
```

```markdown-runner
A: 2,0,9,8,3,4,0
B: 3,1,10,9,4,5,1
```

## Maps

Maps are only to be used when you need to create a replicated array on the
basis on of previous data. Whenever using map always create a blank array in map.

```javascript
let a = [2,0,9,8,3,4,0];

let b = a.map(function(val){
  return val -1
})

let evenMap = a.map(function(val){
  if(val % 2 === 0) return 't' 
  return 'f'
})

console.log(`A: ${a}`);
console.log(`EvenMap: ${evenMap}`);
console.log(`B: ${b}`);

```

```markdown-runner
A: 2,0,9,8,3,4,0
EvenMap: t,t,f,t,f,t,t
B: 1,-1,8,7,2,3,-1
```

## Filter

```javascript

let a = [2,0,9,8,3,4,0];

let even = a.filter(function(val){
  if(val%2===0) return true
})

let odd = a.filter(function(val){
  if(val%2===1) return true
})


console.log(`A: ${a}`);
console.log(`Even: ${even}`);
console.log(`Odd: ${odd}`);


```

```markdown-runner
A: 2,0,9,8,3,4,0
Even: 2,0,8,4,0
Odd: 9,3
```

## Reduce

```javascript
let marks = [10,18,16,14]

let totalMarks = marks.reduce(function(summer, val){
  return summer + val;
}, 0);

console.log(`Total Marks: ${totalMarks} out of 80`);

```

```markdown-runner
Total Marks: 58 out of 80
```

## Find 

```javascript
let marks = [10,18,16,14,10]
let checker = marks.find(function(val){
  return val === 10;
});
console.log(checker)
```

```markdown-runner
10
```

```javascript
let a = [
  {id: 1, key: 2},
  {id: 2, key: 1},
  {id: 3, key: 0},
  {id: 2, key: 1},
  {id: 8, key: 0},
];

let finder = a.find(function(val){
  return val.key === 0;
})

console.log(finder);

```

```markdown-runner
{ id: 3, key: 0 }
```

## Some

```javascript
let marks = [18,16,6,14,10]
let anyoneFailing = marks.some(function(val){
  return val < 7;
})
console.log("Anyone Failing: ", anyoneFailing);
```

```markdown-runner
Anyone Failing:  true
```

## Every

```javascript
let marks = [18,16,7,14,10]
let anyoneFailing = marks.some(function(val){
  return val > 7;
})
console.log("Anyone Failing: ", anyoneFailing);
```

```markdown-runner
Anyone Failing:  true
```

## Destructuring and Spread Operator

```javascript

let arr = [1,2,3,4,5];
let [a,b,,c] = arr;       // destructing
console.log(`a: ${a}`);
console.log(`b: ${b}`);
console.log(`c: ${c}`);

```

```markdown-runner
a: 1
b: 2
c: 4
```


```javascript
let arr = [1,2,3,4,5];
let arr2 = [...arr];      // copying the entire array using spread operator.

console.log(arr);
console.log(arr2);
arr2.pop();
console.log(arr);
console.log(arr2);

```

```markdown-runner
[ 1, 2, 3, 4, 5 ]
[ 1, 2, 3, 4, 5 ]
[ 1, 2, 3, 4, 5 ]
[ 1, 2, 3, 4 ]
```

