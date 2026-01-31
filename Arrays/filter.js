const arr=[1,2,3,4,5,6];
let even=arr.filter((num)=>num%2===0);
console.log(even);

let odd=arr.filter((num)=>num%2);
console.log(odd);


/* filter() creates a NEW array containing only the elements that satisfy a condition.

Simple meaning: It checks each element, 
If condition is true → keep it
If condition is false → remove it*/