const arr=[1,2,3];
console.log(Array.isArray(arr));

const name1="abc";
console.log(Array.isArray(name1));


/* Array.isArray() checks whether a value is an array or not.
Returns true → if it is an array
Returns false → if it is NOT an array */



/* Why do we even need Array.isArray()? 

Because in JavaScript:
typeof []        // "object"
typeof {}        // "object"
Both arrays and objects return "object"
So typeof cannot distinguish arrays.

That’s why Array.isArray() exists. */