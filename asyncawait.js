// async function getData(){
//   return "Namasthe";
// }
// const data=getData();
// console.log(data);   //Here the promise object gets printed like fullfilled, status, data


// const datapromise=getData();
// datapromise.then((res)=>console.log(res));   //output:Namasthe





const p=new Promise((resolve, reject)=>{
  setTimeout(()=>{
     resolve("promise resolved value");
  },10000);
});
 

async function handlePromise(){
  console.log("1-Hello World");
  const val=await p;
  console.log("2-Namaste Javascript!!");
  console.log(val);
  console.log("3-Namaste Javascript!!");
}
console.log("4-Hello");
handlePromise();
console.log("5-Hai");