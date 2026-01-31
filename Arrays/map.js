let nums = [1, 2, 3];
let doubled = nums.map(n => n * 2);
console.log(nums); // Here, when we use map the new array will be created the original array wont be changed whatever changes we want to do can be done in my new array the original array stays as it is//

console.log(doubled); //new array

const binaryarr=nums.map(num=>num.toString(2)); //converting the numbers to its binary format//
console.log(binaryarr);


/* map() is an array method that creates a NEW array by transforming each element of an existing array.
Simple meaning: It loops through every element, Applies a function Returns a new array and Return is mandatory in map.
This is the big difference from forEach */