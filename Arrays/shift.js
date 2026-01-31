const arr1=[1,2,3,4,5];
arr1.shift();
console.log(arr1);

const arr2=[];
console.log(arr2.shift());  //shift() on empty array gives 'undefined' it doesn't give error//



/* shift() removes the FIRST element from an array.
Modifies the original array
Returns the removed element */