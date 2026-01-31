const fruits=["apple","banana","mango","cherry","watermelon"];
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("orange"));  // If value is not found it returns -1 //


/* indexOf() returns the index of the FIRST occurrence of a given value in an array.
Simple meaning: You give a value
JS searches the array
Returns its index */


/* Basic syntax
array.indexOf(value, fromIndex);
value → element to search
fromIndex (optional) → where to start searching */


// using fromIndex //
console.log(fruits.indexOf("banana", 4));  // It start searches from index 4 where the banana is at index 1 so it returns -1 //
