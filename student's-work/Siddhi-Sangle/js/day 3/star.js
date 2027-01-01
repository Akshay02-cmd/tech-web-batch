// for(let i=1;i<=4;i++){

//     let row=" " 

// for(let j=1;j<=i;j++){

//      row=row + " * "
    
// }

// console.log(row)


// }

// let n = 5;

// for (let i = 1; i <= n; i++){
//     let row = " ";

//     for (let j = 1; j <= n; j++){

//         if (j <= n - i){
//             row = row + "   ";
//         } else{
//             row = row + " * ";
//         }
//     }

//     console.log(row);
// }


// for(let i = 1; i <= 4; i++) {
//     let row = " ";

//     for(let j = 1; j <= 4; j++) {

//         if(j <= 4 - i) {
//             row = row + "   ";
//         }else {
//             row = row + " * ";
//         }
//     }

//     console.log(row);
// }

// for (let i = 1; i <= 5; i++) {

//     let row = "";

//     for (let j = 1; j <= 5 - i; j++) {
//         row = row + "  ";
//     }

//     for (let j = 1; j <= i; j++) {
//         row = row + "* ";
//     }

//     console.log(row);
// }

// for(let i=1;i<=26;i++){

//     let row=" " 

// for(let j=1;j<=i;j++){

//      row=row +String.fromCharCode(64+j)+" ";
    
// }

// console.log(row)


// }

// let arr=['A','B','C','D' ,'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'  ]
// console.log(arr.length)
// for(let i=0;i<=25;i++){

//     let row=" " 

// for(let j=0;j<=i;j++){

//      row= row + arr[j]+" "
    
// }

// console.log(row)


// }


// for(let i=0;i<=4;i++){

//     let row=" "

// for(let j=0;j<=4;j++){

//     if((i==j)||(i+j==4)){

//      row=row + "*"

//     }else{
//          row=row + " "
//     }
    
// }

// console.log(row)


// }

// for(let i=0;i<=4;i++){

//     let row=" "

// for(let j=0;j<=4;j++){

//     if((i==0||i==4||j==0||j==4)){
//      row=row +"*"
//     }else{

//      row=row +" "
//     }
// }

// console.log(row)


// }

// for(let i=0;i<=4;i++){

//     let row=" "

// for(let j=0;j<=4;j++){

//     if((i==0||i==4||j==0||j==4)){
//      row=row +"*"
//     }else{

//      row=row +" "
//     }
// }

// console.log(row)


// }

for(let i=0;i<=3;i++){

    let row=" "

for(let j=0;j<=3;j++){

    if((i==j)||(i+j==3)){

     row=row + " "

    }else{
         row=row + "*"
    }
    
}

console.log(row)


}