//This doesn’t show values directly — you must iterate.//
const arr=[1,2,3];
const itr=arr.entries();
console.log(itr); //Object [Array Iterator] {}

//we need to iterate using for & of//
const fruits=["apple","banana","cherry"];
for(const[index,value]of fruits.entries()){
console.log(index,value); //0 apple 1 banana 2 cherry
}



/* Syntax
array.entries();
It does NOT return an array
It returns an iterator */




/* entries() returns an iterator of key–value (index, element) pairs from an array.
Simple words:
It gives both index and value together
One pair at a time
Used mainly in loops */