# Question Bank:

## Question 1

**Q:** Create an object for a student with name, age, and isEnrolled.

```javascript

let student = {
    name: "Pinkman",
    age: "20",
    isEnrolled: true,
    'first-name': "Jessie",
}
console.log(student);
console.log("Name: ", student['first-name']);

```

```markdown-runner
{
  name: 'Pinkman',
  age: '20',
  isEnrolled: true,
  'first-name': 'Jessie'
}
Name:  Jessie
```

## Question 2

**Q:** Destructure the lat and lng from the obj.

```javascript

const locations = {
    city: "Sydney", 
    coords: {
        lat: 23.2,
        lng: 80.2,
    }
}

let {city} = locations
let {lat,lng} = locations.coords

console.log("City: ", city);
console.log("Latitude: ", lat);
console.log("Longitude: ", lng);

```

```markdown-runner
City:  Sydney
Latitude:  23.2
Longitude:  80.2
```
## Question 3

**Q:** Destructure the key "first-name" as a variable called firstName

```javascript
let student = {
    name: "Pinkman",
    age: "20",
    isEnrolled: true,
    'first-name': "Jessie",
}

// incorrect as this does not use destructuring. 
let firstName = student["first-name"];          

// The correct way
let {"first-name": firstNamer} = student;

console.log("First Name:", firstName);
console.log("First Name:", firstNamer);

```

```markdown-runner
First Name: Jessie
First Name: Jessie
```

## Question 4

**Q:** Use Object.entries() to print all key-value pairs as:
title: JavaScript
duration: 4 weeks


```javascript

const course = {
    title: "JavaScript",
    duration: "4 weeks",
};

let abc = Object.entries(course);

```

```markdown-runner
undefined
undefined
```

## Question 1

**Q:** Deep clone the obj1 safely.
```javascript

const obj1 = {info: {score: 80}};
const clone = JSON.parse(JSON.stringify(obj1));
clone.info.score = 100;
console.log(obj1.info.score);

```

```markdown-runner
80
```

