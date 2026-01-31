const arr1=[1,2,[3,4]];
const res1=arr1.flat();
console.log(res1);  //[ 1, 2, 3, 4 ]//


const arr2=[1,2,[3,[4,5]]];
const res2=arr2.flat();
console.log(res2);  //[ 1, 2, 3, [ 4, 5 ] ]//
//Here the flat() will remove one nested at a time so if we want to remove all the nested loops then we need to pass the no.of the depths that we need to remove in ()//


const arr3=[1,2,[3,[4,5]]];
const res3=arr3.flat(2);
console.log(res3);


//If we want to remove all the nested at a time we can directly pass infinity

const arr4=[[1,2,[3,[4,5],[6]]]];
const res4=arr4.flat(Infinity);
console.log(res4);


/* Basic syntax
array.flat(depth);
depth → how deep you want to flatten
Default depth = 1 */

/* flat() is used to flatten (reduce the nesting of) an array.
In simple words:
It removes nested arrays
Makes the array simpler (one level) */