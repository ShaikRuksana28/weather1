
// //odd numbers using for-loop
// for(let i=1;i<=11;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }
//even numbers using for-loop
// for(let i=0;i<=10;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }
let arr=[1,5,6,8,9]
for(let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
}
// acess are in loop
arr=[1,2,3,4]
for(number of arr)
{
    console.log(number);
}
// Char
for(char of "coding"){
    console.log(char);
}
// nested foe loops
arr=[[1,2,3],[4,5,6],[7,8,9]]
for(rows of arr){
    for(col of rows){
        console.log(col);
    }
} 
// arr=[[1,2,3],[4,5,6],[7,8,9]]
// for(cols of arr){
//     for(row of cols){
//         console.log(row);
//     }
// } 
// Defining objects in loop
const person={
    name:"Rukzz",
    age:20,
    qualification:12,
}
console.log(person);
console.log(person["name"]); //display person name
console.log(person["age"]);//display person age
console.log( person["qualification"]);
let p="age";
console.log(person.age)
// for dispaly we can only define numbers(output will only come foe numbers otherwise it will rise errors)
const obj={
    null:0,
    undefined:1,
    g:3,
    let:15
}
console.log(obj);
obj.null=15;//changing element
console.log(obj);
obj.departement="cse";//adding element
console.log(obj);
delete obj.undefined;//deleting an element
console.log(obj);
//objects inside objects
const students={
    student1:
{
    name:"Rukku",
    age:18,
},
student2: 
{
    name:"Asru",
    age:18,}
}
console.log(students);
console.log(students.student1);
console.log(students.student2);
console.log(students.student1.age);
console.log(students.student2.age);
const student=[
    {name:"Ruku",age:20},//this 3 are like matrix(index)
    {name:"Asru",age:19},//index1
    {name:"Niku",age:19},//index2
]
console.log(student[0]);
console.log(student[1]);
console.log(student[2]);
// math values
console.log(Math);
console.log(Math.abs());
console.log(Math.PI);//pii value(3.14)
console.log(Math.ceil(5.111));//takes the nearest largest value
console.log(Math.ceil(-5.867));
console.log(Math.floor(5.8970));//takes the nearest least number
console.log(Math.floor(-5.3970));
console.log(Math.random());//picks random number from 1to10 but doesn't print 1
console.log(Math.random()*5);//performs arthimetic operations with random number
console.log(Math.round(1000*5));//perform arthimetic operations 
console.log(Math.ceil(Math.random()*12));//avoids points




