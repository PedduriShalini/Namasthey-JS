const arr=[1,2,3,4,5];
arr.reverse();
console.log(arr); //[ 5, 4, 3, 2, 1 ]


//As mentioned the reverse() will change the original array so if we don't want to change the original array then we can use//
 const nums=[0,1,2,3,4,5];
const reversed=[...nums].reverse();
console.log(nums);  //[ 0, 1, 2, 3, 4, 5 ]
console.log(reversed);   //[ 5, 4, 3, 2, 1, 0 ]



/* reverse() reverses the order of elements in an array.
Modifies the original array
No arguments needed */