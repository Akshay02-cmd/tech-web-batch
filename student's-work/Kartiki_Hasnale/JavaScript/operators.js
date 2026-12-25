let a=12;
let b=1;


// let result = 100

//for(let i=1; i<15; i++){
  //   result += i;
   // console.log(result)
//}

//let c =10;
//let d = 10;

//let bool = c > d;
//console.log(bool);

//let bool1 = true;
//let bool2 = true;

//console.log(~bool1);

//if(a > b){
  //   console.log("a is greater than b");
//}
//else if(b > a){
//    console.log("b is greater than a");
//}
//else{
  //  console.log("a is equal to b");
//}

//if(a % 2 ==0){
 //   console.log("a is even");
//}
//else{
  //  console.log("a is odd");
//}

for(let i =1; i<= 50 ; i++)
{
    let isPrime = true;

    if(i<=1){
        isPrime= false;
    } 
    else {
     for(let i=2; i<= Math.sqrt(i); i++){
        if(i % i == 0){
            isPrime = false;
            break;
        }
    }
}
if(isPrime){
    console.log(i + " is prime number");}}