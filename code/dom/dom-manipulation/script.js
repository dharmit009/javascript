let listItems = document.querySelectorAll('li');
console.log(listItems);


listItems.forEach(element => {
    element.style.backgroundColor = 'lightgreen';
    element.style.color = '#4a4a4a';
});

const listing = document.getElementsByClassName('liste');
console.log(listing); // html collection 

// converting html collection to js array.
const jlist = Array.from(listing);

jlist.forEach(element => {
    console.log(element);
    element.style.color = 'blue';
});

let heading = document.getElementById('title');
console.log(heading);
console.dir(heading);
heading.style.color = 'lightgreen'

