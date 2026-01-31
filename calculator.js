const a=document.getElementById("text1");
const b=document.getElementById("text2");
const result=document.getElementById("result");
const add=document.getElementById("add");
const sub=document.getElementById("sub");
const mul=document.getElementById("mul");
const div=document.getElementById("div");
const mod=document.getElementById("mod");
const clear=document.getElementById("clear");

add.addEventListener("click",function(){
  const n1=Number(a.value);
  const n2=Number(b.value);
  const sum=n1+n2;
  result.innerHTML="Result: "+sum;
});
sub.addEventListener("click",function(){
  const n1=Number(a.value);
  const n2=Number(b.value);
  const diff=n1-n2;
  result.innerHTML="Result: "+diff;
});
mul.addEventListener("click",function(){
  const n1=Number(a.value);
  const n2=Number(b.value);
  const multiply=n1*n2;
  result.innerHTML="Result: "+multiply;
});
div.addEventListener("click",function(){
  const n1=Number(a.value);
  const n2=Number(b.value);
  if(n2===0){
    result.innerHTML="Cannot Divide by zero";
  }else{
    const divide=n1/n2;
    result.innerHTML="Result: "+divide;
  }
});
mod.addEventListener("click",function(){
  const n1=Number(a.value);
  const n2=Number(b.value);
  const modulus=n1%n2;
  result.innerHTML="Result: "+modulus;
});
clear.addEventListener("click", function () {
  a.value = "";
  b.value = "";
  result.innerHTML = "Result:";
});
