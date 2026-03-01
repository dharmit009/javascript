# Objects

JavaScript objects are an almost weirdly versatile collection type. Object literals (POJOs, or "plain old JavaScript objects") are often used to store data in key-value pairs.

```js
const apple = {
  name: "Apple",
  radius: 2,
  color: "red",
};
```

## Accessing Object Properties

```js
console.log(apple.name); // "Apple"
console.log(apple.radius); // 2
console.log(apple.color); // "red"
```

## Syntax of Object

```javascript

let obj = {
  name: "Walter",
  age: 47,
  gender: 'male',
  pfp: 'user.jpg',
};

let a = "pfp";

console.log(obj.name);
console.log(obj["name"]);

// undefined you may think it would find obj.a "a" gets replaced with obj.pfp
// but that's not how js works.
console.log(obj.a);

// The correct way to access the variable would be ...
console.log(obj[a]);

```

```markdown-runner
Walter
Walter
undefined
user.jpg
```

## Nesting and deep access

> **NOTE:** The line `let {lat, lng} = user.address.location;` here you need to use the correctly variable names in order for destructuring to work i.e `lat` and `lng` in this case.

```javascript
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
};

console.log(user);
console.log("Latitude: ", user.address.location.lat);

let {lat, lng} = user.address.location; // kindly read the note above
console.log("Longitude: ", lng);

```

```markdown-runner
{
  name: 'Walter',
  address: {
    city: 'New York',
    pin: '10011',
    location: { lat: 23.2, lng: 77.2 }
  }
}
Latitude:  23.2
Longitude:  77.2
```

## Object Keys and Values

```javascript
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
};

console.log("### List Of Keys ###");
for (let key in user){
  console.log(key);
}
console.log();

console.log("### List Of Keys and Values ###");
for (let key in user){
  console.log(key, ":", user[key]);
}
console.log();

console.log(Object.keys(user));
console.log(Object.entries(user));


```

```markdown-runner
### List Of Keys ###
name
address

### List Of Keys and Values ###
name : Walter
address : { city: 'New York', pin: '10011', location: { lat: 23.2, lng: 77.2 } }

[ 'name', 'address' ]
[
  [ 'name', 'Walter' ],
  [ 'address', { city: 'New York', pin: '10011', location: [Object] } ]
]
```

## Spread Operation

```javascript
const user = {
  name: "Walter",
  city: "New York",
  pin: "10011",
};

let obj = {...user}
console.log(obj);

```

```markdown-runner
{ name: 'Walter', city: 'New York', pin: '10011' }
```

## Object Assign

```javascript
const user = {
  name: "Walter",
  city: "New York",
  pin: "10011",
};

let out = Object.assign({}, user);
console.log(out);

let out2 = Object.assign({hero: "false"}, user);
console.log(out2);
```

```markdown-runner
{ name: 'Walter', city: 'New York', pin: '10011' }
{ hero: 'false', name: 'Walter', city: 'New York', pin: '10011' }
```

## Deep Cloning

```javascript
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
};

const duplicate = {...user};
// console.log(duplicate);

duplicate.name= "Tanisha";
duplicate.address.city = "Toronto";
console.log(user);
console.log(duplicate);

```

```markdown-runner
{
  name: 'Walter',
  address: { city: 'Toronto', pin: '10011', location: { lat: 23.2, lng: 77.2 } }
}
{
  name: 'Tanisha',
  address: { city: 'Toronto', pin: '10011', location: { lat: 23.2, lng: 77.2 } }
}
```
**To resolve this issue we would deep clone:**

```javascript
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
};

// converts your object into string then using json parse we recover the structure.
const duplicate = JSON.parse(JSON.stringify(user));

duplicate.name= "Tanisha";
duplicate.address.city = "Toronto";
console.log(user);
console.log(duplicate);

```

```markdown-runner
{
  name: 'Walter',
  address: {
    city: 'New York',
    pin: '10011',
    location: { lat: 23.2, lng: 77.2 }
  }
}
{
  name: 'Tanisha',
  address: { city: 'Toronto', pin: '10011', location: { lat: 23.2, lng: 77.2 } }
}
```

## Optional chaining 

```javascript
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
};

console.log(user.add);
console.log(user?.add); // optional chaining reduces error

```

```markdown-runner
undefined
undefined
```

## Computed Properties

```javascript

let role = 'admin';
const user = {
  name: "Walter",
  address:{
    city: "New York",
    pin: "10011",
    location: {
      lat: 23.2,
      lng: 77.2,
    },
  },
  [role]: true,
};

console.log(user);
console.log("Admin Role:", user.admin);
```

```markdown-runner
{
  name: 'Walter',
  address: {
    city: 'New York',
    pin: '10011',
    location: { lat: 23.2, lng: 77.2 }
  },
  admin: true
}
Admin Role: true
```


