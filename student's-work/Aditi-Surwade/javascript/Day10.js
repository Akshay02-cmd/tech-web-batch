// console.log("start")
// console.log("processing")
// console.log("end")

// console.log("start")
// setTimeout(()=>{
//     console.log("processing")
// },5000)
// console.log

// function greet()
// {
//     console.log("Good Morning")
// }
// function names(name,greet)
// {
//     console.log(`hello ${name}`);
//     setTimeout(()=>{
//         },4000);
// }
// names("Aditi",greet)

// const promises=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success)
//     {
//         resolve("task is completed")
//     }
//     else{
//         reject("task is terminated")
//     }
// }).then((obj)=>{
//     console.log(obj)
// }).catch(()=>{
//     console.log(obj)
// }).finally(()=>{
//     console.log("operation is completed")
// })

// Promise.resolve(10)
//     .then((result)=>{
//         console.log(result)
//         return result*1;
//     }).then((result)=>{
//         console.log(result)
//         return result*2;
//     }).then((result)=>{
//         console.log(result)
//         return result*3;
//     }).then((result)=>{
//         console.log(result)
//         return result*4;
//     }).then((result)=>{
//         console.log(result)
//         return result*5;
//     }).finally(()=>{
//         console.log("operation is completed")
//     })

// const divide=new Promise((resolve,reject)=>{
//     const n=0
//     const num=10
//     const status=(num/n==0)?true:false
//     if(status){
//         resolve("got result")
//     }else{
//         reject("error detected")
//     }    
// }).then((res)=>{
//     console.log(res)
// }).catch((res)=>{
//      console.log(res)
// })

//  const evenodd=new Promise((resolve,reject)=>{
//     const num=10
//     const status=(num%2==0)?true:false
//     if(status){
//         resolve("got even")
//     }else{
//         reject("error odd")
//     }    
// }).then((res)=>{
//     console.log(res)
// }).catch((res)=>{
//      console.log(res)
// })

// async function func_name(){
//     //async-actions
// }
// async function greet() {
//     return "hello world"
// }
// console.log(greet());

// function getdata(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data Received");
//         },2000);
//     });
// }
// async function displayData(){
//     console.log("start");
//     const result=await getdata();
//     console.log(result);
//     console.log("end");
// }
// displayData();

// function getdata(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data Received");
//         },2000);
//     });
// }
// function getRole(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Developer");
//         },2000);
//     });
// }
// function getUser(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Aditi");
//         },2000);
//     });
// }

// async function displayData(){
//     console.log("start");
//     const result=await getdata();
//     console.log(result);

//     const getRole=await getRole();
//     console.log(getRole);

//     const getUser=await getUser();
//     console.log(getUser);

//     console.log("end");
// }
// displayData();

// async function getData(){
//     try{
//         console.log("Fetching Data")
//         const result=await Promise.reject(
//             new error("something went wrong")
            
//         );
//         console.log(result)
//     }catch(error)
//     {
//         console.log("Error:",error.message);
//     }finally{
//         console.log("operation completed")
//     }
// }
// getData();

// fetch("https://jsonplaceholder.typicode.com/posts/")
//     .then((response)=>response.json())
//     .then((data)=>console.log(data));

// async function getUsers(){
//     try{
//         const response =await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );
//         const data=await response.json();
//         console.log(data);
//     }catch(error)
//     {
//         console.log("error:",error.message);
//     }
// }
// getUsers();