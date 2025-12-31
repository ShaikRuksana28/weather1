//default parameters
function sum(a=1,b)
{
   return a+b;
}
console.log(sum(2));

//spread function
arr=[25,-20,57,65,-45,-10]
console.log(Math.min(arr));//we will get NaN coz arr is object ,, object is not declarable in function
console.log(Math.min(arr[0],arr[1],arr[2]));//to overcome above line we use indexes of arr to print min numbers 
console.log(Math.min(...arr));//it is a spread fun(if we use this it will directly print the min num in whole arr)
arr1=[23,65,76,43,34,56]
function arr1(...args){
    return args;//arguments
}
console.log(arr1);
let arr2=[...arr]
console.log(arr2.push(50));
console.log(arr2);
console.log(arr1);
let char=[..."Rukku"]//spread in char
console.log(char);

//using spread with object
const obj={
    name:"Rukku",
    age:20
}
const copy={...obj}
console.log(copy);

const obj2={...arr1}
console.log(obj2);

const obj3={..."Rukzz"}
console.log(obj3);

//rest function(takes multiple values and gather into iterables )
myfun(1,2,3,4,5)
function myfun(){
    console.log(arguments);//opposite to spread values and gather as iterable 
}
function my(...args){
    return args.reduce((sum,el)=>sum+el);
}
console.log(my(1,2,3,4,5,6,7));
//destructor
A=[1,2,3,4,5]
let[number1,number2]=A;
console.log(number2);

const person={
    name:"Rukk",
    age:20,
    username:"rukzz123",
    password:1010
}
console.log(person);
let{username,password}=person
console.log(username);
console.log(password);
let{username:user,password:pass}=person
console.log(pass);
console.log(user);
console.log(username);
console.log(person);

//dom(document object model)
//dom follows two steps:1.select the element, 2.manipulate html
// in inspect console
//next type document next console.dir(document) next console.dir(document.all)


console.dir(doucment)
console.dir(doucment.all)
console.dir(doucment.all[5])


