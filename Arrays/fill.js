const arr1=[1,2,3,4];
arr1.fill(0);
console.log(arr1);  //[0, 0, 0, 0]//

const arr2=[1,2,3,4];
arr2.fill(9,1);
console.log(arr2);   //(Fills from index 1 till end)//



/* fill() fills (replaces) elements in an array with a static value.
Modifies the original array
Useful for initialization */