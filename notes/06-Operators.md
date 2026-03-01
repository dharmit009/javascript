# Operators:

## Arithemetic Operators
+  --> Concatination or Addition
-  --> Substraction
*  --> Multiplication
/  --> Division
%  --> Modulus / Remainder
** --> Exponential / Power

## Assignment Operator
=  --> Sets the value
+= --> Adds the value to operand 
-= --> Substracts the value from operand
*= --> Multiplies the value from operand
/= --> Divides the values from operand
%= --> Give me the remainder of the operand

## Comparision Operator
==  --> Check the value but **does not** check the data type.
=== --> Check the value and it's data type. 
!=  --> Check if the value is false but does not check the data type. 
!== --> Check if the value is false and their data types are same. 
<   --> Smaller than 
>   --> Greater than
<=  --> Smaller than or equal 
=>  --> Greater than or equal

## Logical Operators

&& --> And Operation.
|| --> Or Operation.
!  --> Inverts the value from true to false and vice versa. 
!! --> Shows you the real value in terms of true and false. 

## Uniary Operators

++ --> preincrement and postincrement 
-- --> predecreemnt and postdecrement
typeof --> shows the data type of the value provided.  
instanceOf --> Can be used to find if it's an instanceof any particular data type (can only be used with reference values)

```js
let a = 12;
console.log(a) // 12
++a
console.log(a) // 13
a++
console.log(a) // 13
console.log(a) // 12

```
## Ternary Operator
?: --> Ternary Operator

```js 

// [condition] ? true code : false code

let age = 20;
let validVote = age >= 18 ? true : false;
console.log(validVote) 						// true
```
