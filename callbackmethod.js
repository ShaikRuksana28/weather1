// function b(a){
//     console.log(a(5,6));
// }
// b((a,b)=>{return a+b});

// function b(a)
// {
//     a();
// }
// b(()=>{console.log("HI")});


// function b(a,b,add){
//     console.log(add(a,b));
// }
// b(7,8,(a,b)=>{return a+b});


// var error;
// function b(error,callback){
//     if(error){
//         console.log("error");
//         return
//     }
//     callback();
// }
// b(error,()=>{console.log("hi")})

// function divide(a, b, callback){
//     if (b==0){
//         return callback (new Error("Division by zero"),null);
//     }
//     callback(null,a/b);
// }
// divide(10,0,(err,result)=>{
//     if(err){
//         console.error(err.message);
//         return;
//     }
//     console.log("Result:",result);

// })


// const buf=Buffer.alloc(10);  //default buffer value 0
//console.log(buf);

// const buf=Buffer.from("Node");  //encoding ways(UTF-8) node-4e,6f(0),64(d),65(e)
// console.log(buf);                    //when u try to print whole buf value u will get UTF-8 values
// console.log(buf[0]);
// console.log(buf[1]);                  //when you try to print separate buf value u will get in buf 
// console.log(buf[2]);
// console.log(buf[3]);


// const buf=Buffer.from([65,66,67]);
// console.log(buf);
// console.log(buf.toString());

// const buf=Buffer.from("Node");
// console.log(buf);
// console.log(buf.toString());


// const buf=Buffer.from("Hello");
// console.log(buf);
// console.log(buf.length);

// const buf=Buffer.from("$");
// console.log(buf);
// console.log(buf.length);

const buf=Buffer.alloc(10);
buf.write("hi");   // it will write 10 times but there are only two characters so it prints h and i values remaming 0's
console.log(buf);
console.log(buf.toString());

