// console.log("Start")
// console.log("Processing")
// console.log("End")

// function greet (){
//     console.log("Good Morning")
// }

// function names(name,greet){
//     console.log(`Hello ${name}`);
//     setTimeout(()=>{
//         greet();
//     },3000);
//     // greet();
// }

// names("Shravani",greet)

//How to create Task.....
// const promises=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve("Task is completed")
//     }else{
//         reject("Task got terminated")
//     }
// }).then((obj)=>{
//     console.log(obj)
// }).catch((obj)=>{
//     console.log(obj)
// }).finally(()=>{
//     console.log("Operation is Completed")
// })

// Promise Chaining
// Promise.resolve(10)
//     .then((result)=>{
//         console.log(result);
//         return result*2;
//     })
//     .then((result)=>{
//         console.log(result);
//         return result*3;
//     })
//     .then((result)=>{
//         console.log(result);
//         return result*4;
//     })
//     .then((result)=>{
//         console.log(result);
//         return result*5;
//     })
//     .then((result)=>{
//         console.log(result);
//         return result*6;
//     })
//     .finally(()=>{
//         console.log("Operation is completed")
//     })

// Error Handaling in Promise

// const divZero=new Promise((resolve,reject)=>{
//     const n=0;
//     const num = 10;

//     const status=(num/n==0)?true:false
//     if(status){
//         resolve("got result")
//     }else{
//         reject("error detected")
//     }
// }).then((res)=>{
//     console.log(res);
// }).catch((res)=>{
//     console.log(res);
// })
// .............................................
// Even Odd Promise
// const evenOdd=new Promise((resolve,reject)=>{
//     const num = 10;

//     const status=(num%2==0)?true:false
//     if(status){
//         resolve("Number is Even")
//     }else{
//         reject("Number is odd")
//     }
// }).then((res)=>{
//     console.log(res);
// }).catch((res)=>{
//     console.log(res);
// })
// ...........................
// async function greet() {
//     return "Hello ";
// }
// console.log(greet());
// ..........................................
// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data Received");
//         },2000);
//     });
// }
// function getRole(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Intern");
//         },2000);
//     });
// }
// function getUser(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Shravani");
//         },2000);
//     });
// }

// async function displayData() {
//     console.log("Start");
//     const res=await getData();
//     console.log(res);

//     const role=await getRole();
//     console.log(role);

//     const user=await getUser();
//     console.log(user);

//     console.log("end");
// }
// displayData()
// ............................
// async function getData() {
//     try{
//         console.log("Fetching data");
//         const res=await Promise.reject(
//             new error("Something went wrong")
//         );
//         console.log(res);
//     }catch(error){
//         console.log("Error: ",error.message);
//     }finally{
//         console.log("Execution Completed");
//     }
// }
// getData();

// fetch("https://jsonplaceholder.typicode.com/posts/")
//     .then((response)=>response.json())
//     .then((data)=>console.log(data));
    // .catch((error)=>{
    //     console.log(error);
    // })

async function getUsers() {
    try{
        const response=await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        const data=await response.json();
        console.log(data);
    }catch(error){
        console.log("Error :",error.message);
    }
}
getUsers();