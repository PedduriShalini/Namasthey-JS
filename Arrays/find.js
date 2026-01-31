const arr=[5, 12, 8, 130, 44];
const result=arr.find(n=>n>10);
console.log(result);

/* Working:(n>10)
5>10 → false
12>10 → true → STOP */

/* find() returns the FIRST element in an array that satisfies a condition.
Simple meaning: It checks elements one by one
As soon as condition becomes true
It stops and returns that element

Unlike filter, it returns only one value, not an array. */