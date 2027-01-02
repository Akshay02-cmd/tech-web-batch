let students=['Aditi', 'aditya', 'shravani', 'ankita', 'siddhi'];
// console.log(students);

// console.log(students.length)

// console.log(students[0]);
// console.log(students[4]);

// students.push('Akshay');
// console.log(students);

// console.log(students.shift())
// console.log(students)

// console.log(students.push('Aditi'))
// console.log(students)

// console.log(students.includes('Aditi'))

// let numbers=[10,20,30,40,50,60,70,80,90,100];
// console.log(numbers);
//let sum=0;
//for(let i=0;i<numbers.length;i++)
// {
//     sum=sum+numbers[i];
// }
// console.log(sum);

// let max=numbers[0];
// for(let i=0;i<numbers.length;i++)
// {
//     if(numbers[i]>max)
//     {
//         max=numbers[i];
//     }
// }
// console.log(max);

// let min=numbers[0];
// for(let i=0;i<numbers.length;i++)
// {
//     if(numbers[i]<min)
//       {
//         min=numbers[i];
//     }
// }
//  console.log(min);


//let numb=[10,20,30,45,55,60,70,80];
// let even=0;
// let odd=0;
// for(let i=0;i<numb.length;i++)
// {
//     if(numb[i]%2==0)
//     {
//         even=even+1;
//     }
//     else
//     {
//        odd=odd+1;
//     }
// }
// console.log(even);
// console.log(odd);

// let even=[]
// for(let i=0;i<numb.length;i++)
// {
//     if(numb[i]%2==0)
//     {
//         even.push(numb[i]*numb[i])
//     }
// }
// console.log(even)

// let arr=[10,20,30,40]
// let c1=0;
// let c2=3;
// let temp=0
// for(let i=0;i<arr.length-1;i++)
// {
//     if(c1==c2||c1<c2)
//     {
//         temp=arr[c1];
//         arr[c1]=arr[c2];
//         arr[c2]=temp;
//     }
//     c1++
//     c2--
// }
// console.log(arr);

// let arr=[10,20,30,40]
// let max=0;
// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]>max)
//     {
//       max=arr[i]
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

// //let max = 0
// let number=[10,20,45,38,50,11,2]
// // for(let i=0;i<number.length;i++)
// // {
// //     if(number[i]>max)
// //     {
// //         max=number[i];
// //     }
// // }
// // console.log(max)

// let max2=0
// for(let i=0;i<=number.length;i++)
// {
//         if (number[i] > max2 && max != number[i]) {
//             max2=number[i];
            
//         }  
// }
// console.log(max2)

let arr_n = [11,11,2,3,5,3,27,9]

for (let i = 0; i < arr_n.length-1; i++) {
    
    for (let j = 1; j < arr_n.length; j++) {
            if (arr_n[i] == arr_n[j]) {
                arr_n.splice(j,1)
            }
    }
}
console.log(arr_n)









