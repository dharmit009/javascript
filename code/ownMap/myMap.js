var arr = [1, , 3];

function myMap(arr, operation) {
  for (x = 0; x < arr.length; x++) {
    operation(arr[x], x);
  }
}

const result = myMap(arr, (value, index) => {
  return value * 2;
});

console.log(operation);
