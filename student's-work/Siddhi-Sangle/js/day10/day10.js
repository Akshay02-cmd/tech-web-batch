// console.log("start")
// console.log("processing")
// console.log("end")

// function greet(){
//     console.log("Good morning")

// }
// function names(name,greet){
//     console.log(`hello ${name}`);
//     greet();
// }

// names("Siddhi",greet)


// function greet(){
//     console.log("Good morning")

// }
// function names(name,greet){
//     console.log(`hello ${name}`);
//     setTimeout(()=>{
//         greet()
//     },4000);
// }

// names("Siddhi",greet)

// const promises =new Promise((resolve,reject)=>{
//     let success =false;
//     if (success) {
//         resolve("task is completed")
//     }else{
//         reject("task got terminated")
//     }
// }).then((object)=>{
//     console.log(object)
// }).catch((object)=>{
//     console.log(object)
// }).finally(()=>{
//      console.log("operation is completed")
// })


// Promise.resolve(10)
// .then((result)=>{
//     console.log(result)
//     return result*1;

// }).then((result)=>{
//     console.log(result)
//     return result*2;

// }).then((result)=>{
//     console.log(result)
//     return result*3;

// }).then((result)=>{
//     console.log(result)
//     return result*4;

// }).then((result)=>{
//     console.log(result)
//     return result*5;

// }).finally(()=>{
//     console.log("operation is completed")
// })


// const divZero = new Promise((resolve,reject)=>{
//     const n = 0
//     const num = 10
    
//     const status =(num/n ==0)? true : false
//     if(status){
//         resolve("got result")
//     }else{
//         reject("error detect")
//     }
// }).then((res)=>{
//     console.log(res)
// }).catch((res)=>{
//     console.log(res)
// })


// even or odd

// const evenOdd = new Promise((resolve,reject)=>{
// const num = 33;
    
//     const status =(num%2 ==0)? true : false
//     if(status){
//         resolve("Number is even")
//     }else{
//         reject("Number is odd")
//     }
// }).then((res)=>{
//     console.log(res)
// }).catch((res)=>{
//     console.log(res)
// })

// async

// async function greet(){
//     return "Hello World"
// }
// console.log(greet())

// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data received");
//         },2000);
//     });
// }

// function getUser(){
//     return new Promise((resolve)=>{
//          setTimeout(()=>{
//             resolve("Siddhi");

//     },1000)
// })
// }

// async function displayData(){
//     console.log("start");
//     const result =await getData();
//     console.log(result);

//      const getuser =await getData();
//     console.log(getuser);

//     console.log("end")
// }
// displayData()


// async function getData(){
//     try{
//         console.log("feteching Data")
//         const result =await Promise.reject(
//             new error("Something went wrong")
//         );
//         console.log(result)
//     }catch(error){
//         console.log("error:",error.message);
//     }finally{
//         console.log("Operation completed")
//     }
// }
// getData();


// FETCH API

// fetch('https://jsonplaceholder.typicode.com/posts/')
//    .then((res)=>res.json())
//    .then((data)=>console.log(data));

// async function getUsers() {
//     try {
//         const response=await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         ); 

//         const data=await response.json();
//     console.log(data)
//    }catch(error){
//     console.log("Error:",error.message)
//    }
// }

// getUsers();

