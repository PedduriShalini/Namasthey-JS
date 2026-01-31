const arr=[1,2,5];
//add the element//
arr.splice(2,0,3,4);
console.log(arr); // [ 1, 2, 3, 4, 5 ]

//remove the element//
const remove=arr.splice(0,3);
console.log(remove); // [ 1, 2, 3 ]
console.log(arr); // [ 4, 5 ]     

//Replacing Element//
const arr1=[1,2,3,4,5];
arr1.splice(1,2,9,8);
console.log(arr1);

//In splice(), the startIndex is the fixed position where both deletion and insertion happen.

/* Syntax
array.splice(startIndex, deleteCount, item1, item2, ...);
startIndex → where operation starts
deleteCount → how many elements to remove
item1, item2... → elements to add (optional) */


/* splice() is used to ADD, REMOVE, or REPLACE elements in an array.
Modifies the original array
Very powerful */

