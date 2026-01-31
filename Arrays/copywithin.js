const arr=[1,2,3,4,5];
arr.copyWithin(0,3);
console.log(arr);  // [ 4, 5, 3, 4, 5 ] //  
//Copy from index 3 → [4,5]
//Paste at index 0

/* Syntax:
array.copyWithin(target, start, end);
target → index where copying starts
start → index from where elements are copied (inclusive)
end → index where copying stops (exclusive, optional) */



/* copyWithin() copies a part of an array to another position in the SAME array.
Modifies the original array
Does not change array length */