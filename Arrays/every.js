const arr1=[2,4,6,8];
const allEven=arr1.every(n=>n%2===0);
console.log(allEven);
// Here output will be 'true' because all the elements are 'even' which satisfies the condition n%2===0 //


const arr2=[1,2,3,5];
const allOdd=arr2.every(n=>n%2);
console.log(allOdd);
// Here output will be 'false' because 2 is even //


/* every() checks whether ALL elements in the array satisfy a condition.
Simple meaning:
If every element passes → true
If even one element fails → false */