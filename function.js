// function fun(a,b){
//     return a+b;
// }
// c=myfun(2,4)
// console.log(c);

// //to concatenate fun
//function myfun(s){
 //   return (s[0]+s[1]+s[2])
//}
//s=["Hello","every","one"]
//console.log(s);

//let x=20;//global scope
//function fun()
//{
//    let y=10;//local scope
//    console.log(y);
//    console.log(x);
//}
//fun();
//console.log(x);
//console.log(y);

let x=20;//global
function myfun(){
  let y=10;//local
  console.log(x);
  console.log(y);
  function out(){
      let z=10;
      console.log(z);
      console.log(x);
      console.log(y);
   }
   out();
}
myfun();
console.log(x);

//function expressions
const sum=function(a,b){
   return a+b;//a+b is one expresssion and here we are doing arthimetic operation calling its function
}
console.log(sum(5,3));

//high ordered funcction
function m(func,count)
{
   for(let i=1;i<=count;i++)
   {
      func();
   }
}
let greet=function()//with name 
{
   console.log("Hello");
}
m(greet,100);
m(function() { //without name direct we gave function to try
   console.log("namsthe")
},1000);

//object
const cal={
   add:function(a,b)//add(a,b)-we can use like this also without fun name, when we write fun inside object if we not given name also its fine
   {
      return a+b;
   },
   sub:function(a,b)
   {
      return a-b;
   },
   mul:function(a,b)
   {
      return a*b;
   }
}
console.log(cal.add(2,3));
console.log(cal.sub(2,3));
console.log(cal.mul(2,3));

//typeof(arr)-'object'

//this keyword-for functions this keyword is imp when we call objects
//const student={
//   name:"nikki",
//   age:14,
//   math:20,
//   eng:45,
//   sci:68,
//   getavg()
//   {
//      let avg=(this.math+this.eng+this.sci)/3;
//      console.log(avg); //when we want to call element which is inside object then we have to use .getavg() while getting o/p in console
//   }
//
//}
//console.log(student.getavg())

//arrow fun-reduces the syntax
//const student={
   //name:"nikki",
   //age:14,
   //math:20,
   //eng:45,
   //sci:68,
//}
//let getavg=()
//   {
//      //let avg=(this.math+this.eng+this.sci)/3;
//      console.log(avg);
//   }


//setTimeout
console.log("helloooo")
setTimeout(()=>{
   console.log("heyyy");
},2000)

//setinterval
console.log("hii there")
let id1=setInterval(()=>{
    console.log("hello");
},3000)
let id2=setInterval(()=>{
   console.log("hii");
},2000)
clearInterval(id1);//block of action -to clear the block of code from running
clearInterval(id2);

const student={
   eng:65,
   math:67,
   get(){
      console.log(this);
   },
   getavg:()=>
   {
      console.log(this);
   }
}

//array foreach fun
let arr=[2,1,3,4];
arr.forEach(function(el)
{
   console.log(el);
});
let n=arr.map(function(el)
{
   return el/2;
});
console.log(n);

let even=arr.filter(function(el)
{
   return (el%2==0);
});
console.log(even);
let c=arr.every(function(el)
{
   return (el%2==0);
});
console.log(c);
let s=arr.some(function(el)
{
   return (el%2==0);
});
console.log(s);
let res=arr.reduce(function(res,el)
{
   return res+el;
});
console.log(res);