//This doesn’t show values directly — you must iterate.//
const arr=[1,2,3];
const itr=arr.keys();
console.log(itr); //Object [Array Iterator] {}

const fruits=["apple","banana","cherry"];
for(const key of fruits.keys()){
  console.log(key);
}


//Converting keys to an array
const arr1 = ["a", "b", "c"];
console.log([...arr1.keys()]);
 
/* Output:
0
1
2
These are the indexes */

/* keys() returns an iterator containing the KEYS (indexes) of an array.
For arrays:
keys = indexes
values are ignored here */