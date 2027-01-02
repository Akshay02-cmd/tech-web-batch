// let arr=['shravani','aditi','ankita','kartiki','siddhi']
// console.log(arr)
// console.log(arr.length)

// console.log(arr[0])
// console.log(arr[4])

// arr.push('Akshay')
// console.log(arr)

// console.log(arr.shift())
// console.log(arr)
// console.log(arr.unshift('tanvi'))
// console.log(arr)

// let number=[10,20,45,38,50,63,71,84,96,11]
// console.log(number)
// // let sum=0
// // for(let i=0;i<number.length;i++)
// // {
// //     sum=sum+number[i];
// // }
// // console.log(sum)

// // let max=0
// // for(let i=0;i<number.length;i++)
// // {
// //     if(number[i]>max)
// //     {
// //         max=number[i];
// //     }
// // }
// // console.log(max)

// // let min=0
// // for(let i=0;i<number.length;i++)
// // {
// //     if(number[i]<min)
// //     {
// //         min=number[i];
// //     }
// // }
// // console.log(min)


// // let even=0
// // let odd=0
// // for(let i=0;i<number.length;i++)
// // {
// //     if(number[i]%2===0)
// //     {
// //         even=even+1;
// //     }
// //     else
// //     {
// //         odd=odd+1;
// //     }
// // }
// // console.log(even)
// // console.log(odd)

// // let even=[]
// // for(let i=0;i<number.length;i++)
// // {
// //     if(number[i]%2===0)
// //     {
// //         even.push(number[i]*number[i]);
// //     }
// // }
// // console.log(even)

// // let arr1=[10,20,30,40]
// // let c1=0
// // let c2=3
// // let temp=0

// // for(let i=0;i<arr1.length-1;i++)
// // {
// //     temp=arr1[c1];
// //     arr1[c1]=arr1[c2];
// //     arr1[c2]=temp;

// //     c1++;
// //     c2--;

// //     if(c1==c2||c1>c2)
// //     {
// //         break;
// //     }
// // }
// // console.log(arr1)

// let max=0
// console.log(number)
// for(let i=0;i<number.length;i++)
// {
//     if(number[i]>max)
//     {
//         max=number[i];
//     }
// }

// let max2=number.length
// for(let i=0;i<number.length;i++)
// {
//     if(max > max2 && max2 >= number[i])
//     {
//         max2=number[i];
//     }
// }
// console.log(max2)



// // for(let i=0;i<number.length;i++)
// // {
// //     for(let j=0;j<number.length;j++)
// //     {
// //         if(number[i]==number[j])
// //         {

// //         }
// //     }
// // }
// // console.log(max)

let max = 0
let number=[10,20,45,38,50,63,71,84,96,11]
for(let i=0;i<number.length;i++)
{
    if(number[i]>max)
    {
        max=number[i];
    }
}
console.log(max)

let max2=0
for(let i=0;i<=number.length;i++)
{
        if (number[i] > max2 && max != number[i]) {
            max2=number[i];
            
        }  
}
console.log(max2)

let arr_n = [10,1,1,45,96,6,7,6]

for (let i = 0; i < arr_n.length-1; i++) {
    
    for (let j = 1; j < arr_n.length; j++) {
            if (arr_n[i] == arr_n[j]) {
                arr_n.splice(j,1)
            }
    }
}
console.log(arr_n)

