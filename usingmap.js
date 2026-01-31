const users=[
  {firstname:"pedduri",lastname:"shalini",age:20},
  {firstname:"pedduri",lastname:"shankar",age:20},
  {firstname:"pedduri",lastname:"sharadha",age:42},
  {firstname:"pedduri",lastname:"laxman",age:46},
];
//using map//
const arr=users.map((x)=> x.firstname + " " + x.lastname);
console.log(arr);

//using reduce//
const res=users.reduce(function(acc,curr){
  if(acc[curr.age]){
    acc[curr.age]=++acc[curr.age];
  }else{
    acc[curr.age]=1;
  }
  return acc;
},{});
console.log(res);


//using filter//
const res1=users.filter((x)=>x.age<30).map((x)=>x.lastname);
console.log(res1);


//homework of same thing (using filter & map) with reduce//
const res2=users.reduce(function(acc,curr){
  if((curr.age)<30){
    acc.push(curr.lastname);
  }
  return acc;
},[]);
console.log(res2);