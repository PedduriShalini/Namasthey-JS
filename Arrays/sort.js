//For, strings this sort() will work fine//
const fruits=["mango","apple","banana"];
fruits.sort();
console.log(fruits); //[ 'apple', 'banana', 'mango' ]
 
//for numbers, the sort won't work fine, like how it works for strings//
const nums=[30,12,1,3,2];
nums.sort();
console.log(nums);  //[ 1, 12, 2, 3, 30 ]=>wrong o/p
//here it will converts numbers to string "12" comes before "2" and "3" etc...



//ASCENDING ORDER//
const asc=[55,12,90,3,1];
asc.sort((a,b)=>a-b);
console.log(asc);


//DESCENDING ORDER//
const desc=[55,12,90,3,1];
desc.sort((a,b)=>b-a);
console.log(desc);



/* sort() arranges the elements of an array in a specific order.
Modifies the original array
By default, sorts elements as strings */