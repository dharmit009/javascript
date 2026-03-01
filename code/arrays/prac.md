# Arrays

## Question 1

**Question:** Create an array with 3 fruits and print them

```javascript

let fruits = ['Apple', 'Banana', 'Orange']
fruits.push("Mango");
fruits.unshift("Pineapple");
fruits[2] = 'Kiwi';
fruits.pop();
fruits.splice(1, 0, "Red", "Blue");
fruits.forEach(function(fruitName){console.log(fruitName)});

```

```markdown-runner
Pineapple
Red
Blue
Apple
Kiwi
Orange
```

## Question 2

**Question:** Extract only middle three elements from this array and use map to square each number and filter the values which are more than 10.

```javascript
let items = [1,2,3,4,5];
let out = items.splice(1,3);
console.log(out);

let squared = out.map(function(val){
    return val ** 2
});
console.log(squared);

let fillerby10 = squared.filter(function(val){
    return val > 10;
});
console.log(fillerby10);

```

```markdown-runner
[ 2, 3, 4 ]
[ 4, 9, 16 ]
[ 16 ]
```

## Question 3

**Question:** Sort this arrray and alphabetically reverse it.

```javascript
let names = ["zara", "arjun", "mira", 'bhavya'];
names.sort().reverse();
console.log(names);

```

```markdown-runner
[ 'zara', 'mira', 'bhavya', 'arjun' ]
```

## Question 4

**Question:** Use reduce() to find the sum of this array.

```javascript
let a = [10,20,30];

let sum = a.reduce(function(summer, val){
    return summer += val;
}, 0)

console.log("Sum: ", sum);

```

```markdown-runner
Sum:  60
```

## Question 5: 

**Question:** Use .find method to get the first number less than 10

```javascript
let a = [80,82,8,36];

let output = a.find(function(val){
    return val < 10;
})
let output2 = a.some(function(val){
    return val < 35;
})

console.log(output);
console.log(output2);

```

```markdown-runner
8
true
```

## Question 6: 

**Question:** Check if all numbers are even

```javascript
let a = [80,82,8,36];
let b = [81,83,8,36];

let out = a.every(function(val){ return val % 2===0 })
let out2 = b.every(function(val){ return val % 2===0 })

console.log(out);
console.log(out2);

```

```markdown-runner
true
false
```

## Question 7:

**Question:** Merge two arrays using spread operator

```javascript

let a = [1,2]
let b = [2,3]
let c = [...a ,...b];
console.log(c);

```

```markdown-runner
[ 1, 2, 2, 3 ]
```

## Question 8

**Question:** Add "India" to the start of this array using spread operator

```javascript
let countries = ["USA", "UK"]
countries = ["India", ...countries]
console.log(countries);

```

```markdown-runner
[ 'India', 'USA', 'UK' ]
```

## Question 9

**Question:** Clone this array properly (Not by reference)

```javascript

let a = [1,2,3]
let b = [...a]
console.log(a);
console.log(b);
b.pop();
console.log(a);
console.log(b);

```

```markdown-runner
[ 1, 2, 3 ]
[ 1, 2, 3 ]
[ 1, 2, 3 ]
[ 1, 2 ]
```


