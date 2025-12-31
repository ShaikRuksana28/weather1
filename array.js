let num=["apple","mango","pine"]
let num2=["apple",1]
let num3=["aaa","bbb","ccc","vvv"]
console.log(num.length)
console.log(num[0])
console.log(num[0][3])
console.log(num[0].length)
console.log([1,2].length)
console.log(num[0]='fruits')
console.log(num)
console.log(num[7]="papaya")
console.log(num)
console.log(num[4])
console.log(num2.push("orange"))
console.log(num2)
console.log(num.unshift("grapes"))
console.log(num)
console.log(num3)
console.log(num3.shift())
console.log(num3.pop())
console.log(num3)
console.log(num2.indexOf("apple"))
console.log(num3.indexOf("vvv"))
console.log(num3.includes("ccc"))
let num4 = num+num2
console.log(num4)
console.log(num.concat(num2))
console.log(num2.reverse())
console.log(num2.slice(1,3))
console.log(num3.slice(-1))
console.log(num.splice(4,4))
console.log(num)
console.log(num.splice(2,0,"aaa","bbb","ccc","vvv"))
console.log(num)
console.log(num.sort())
console.log(num)
let num5=[20,24,78,45,80,99,76,36]
console.log(num5.sort())
let num6=num5
console.log(num6==num5)
console.log(num6===num5)
console.log(num6.push(69))
console.log(num6)
console.log(num5)
const arr=[10,20,30,40]
console.log(arr)
console.log(arr[3])
console.log(arr.push(50))
console.log(arr)
// arr=[1,2,3]
// console.log(arr)
let arr1=[[1,2,3],[4,5,6],[7,8,9]]
console.log(arr1)
// LOOPS
for(let i=0;i<=10;i++){
    console.log(i)
}
// WHILE
let i=0;
while(i<=10){
    console.log(i);
    i++;
}