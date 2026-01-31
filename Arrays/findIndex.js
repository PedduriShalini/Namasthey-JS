const arr=[5, 12, 8, 130, 44];
const result=arr.findIndex(n=>n>10);
console.log(result);

/* Working: (n>10)
5>10 → false
12>10 → true → index = 1 → STOP  */

/* findIndex() returns the INDEX of the FIRST element that satisfies a condition.
Simple meaning: It searches the array
Stops at the first match
Returns its position (index) */
