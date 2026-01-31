const fruits=["apple","banana","cherry"];
for(const value of fruits.values()){
  console.log(value);
}

//Convert values iterator to array
const arr = [101,102,103];
console.log([...arr.values()]); //[101, 102, 103]


/* values() returns an iterator of the VALUES (elements) in an array.
It gives only the elements
No indexes
Does not modify the array */