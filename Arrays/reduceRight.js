const arr=[1,2,3,4];
const res=arr.reduceRight((acc,n)=>acc+n,0);
console.log(res);


/* reduceRight() works exactly like reduce(), but it processes the array from RIGHT to LEFT.
That’s the only difference. */