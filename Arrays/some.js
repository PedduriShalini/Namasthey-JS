const arr1=[3, 7, 9, 12];
const even=(arr1.some (n=>n%2===0));  // If the condition is satisfied it states 'true' //
console.log(even);
// o/p: true
//Because 12 is even.

const arr2=[2,4,6];
const odd=(arr2.some(n=>n%2));  // If the condition is not satisfied it states 'false' //
console.log(odd);
// o/p: false

/* some() checks whether AT LEAST ONE element in the array satisfies a condition.
Simple meaning:
If any one element passes the test → true
If no elements pass → false */