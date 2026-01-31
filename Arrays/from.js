//convert strings to array//
const str="hello";
const arr=Array.from(str);
console.log(arr);

const nums=Array.from({length:10},(_,i)=>i);
console.log(nums);



/* Basic syntax
Array.from(source, mapFunction);
source → what you want to convert
mapFunction (optional) → transform while creating */



/* Array.from() is used to create a NEW array from array-like or iterable objects.
Simple words:
It converts something into an array
Returns a new array
Does not modify the original thing */