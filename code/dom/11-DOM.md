# DOM - Document Object Model

DOM Stands for **Document Object Model**. It connects web pages to scripts or
programming language by representing the strucuture of document in memory such
as HTML web pages.

The DOM represents a document with logical tree. Each branch of the tree ends in
a node and each node contains objects. [1]

**References:**
[1](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/using_the_w3c_dom_level_1_core-doctree.jpg)

## HTML Selection


### Element By ID
```javascript
const test = document.getElementById('hero-title');
console.log(test);
console.dir(test);
test.style.color='green';
```

### Elements By Class
```javascript
const test = document.getElementsByClass('listItem');
console.log(test);
console.dir(test);
test.style.color='green';
```

### Query Selector

```javascript
const test = document.querySelector('h1');
console.log(test);
console.dir(test);
test.style.color='green';
```
### Query Selector All

```javascript
const test = document.querySelectorAll('h1');
console.log(test);
console.dir(test);

// converting HTML collection to Array
let newTest = Array.from(test);
console.log(newTest);

```

## Text Manipulation 

### Inner HTML

```javascript
let head = document.querySelector('h1');
head.innerHTML = '<i>hey</i>'
```

## Event Listeners
