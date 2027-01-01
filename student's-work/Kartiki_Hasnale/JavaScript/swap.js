//a = 10;
//b = 20;
//c = 30;
//d = 40;
 

//let temp = a;
//a =d;
//d = temp;

//console.log("After swapping a :"+ a)
//console.log("After swapping d :"+ d)

//let temp1 = b;
//b =c;
//c = temp1;

//console.log("After Swapping b :"+ b)
//console.log("After swapping c :" + c)


//let n = 5;

//let y = n ** 2;

//console.log(y)

//if(y < 100 )
//{
//    console.log("y is lies between 0 to 100")
//}else if(y <= 200){
 //   console.log("y lies between 100 to 200")
//}else if(y <= 300)
//{
//    console.log("y lies between 200 to 300")
//}

//a=10;
//b=20;
//c=30;

//if(a>b && a>c){
  //  console.log("a is greater")
//}else if(b>c && b>a){
  //  console.log("b is greater")
//}else{
   // console.log("c is greater")
//}
for(let i=1; i<=4; i++)
{
    let row=" "
    for(let j=0; j<=3; j++){
        row = row+"* " + " "
       
    }
     console.log(row)
}

console.log(" ")
console.log(" ")

for(let i=1; i<=4; i++)
{
    let row=" "
    for(let j=0; j<=3; j++){
        row = row+j+" "
       
    }
     console.log(row)
}


console.log(" ")
console.log(" ")


for(let i=1; i<=4; i++)
{
    let row=" "
    for(let j=1; j<=i; j++){
        row = row+"* "
       
    }
     console.log(row)
}


console.log(" ")
console.log(" ")



for(let i=4; i>=1; i--)
{
    let row=" "
    for(let j=1; j<=i; j++){
        row = row+"* "
       
    }
     console.log(row)
}

console.log(" ")
console.log(" ")


for(let i=1; i<=4; i++)
{
    
    let row=" ";
    for(let j=1; j<=4; j++)
        {
        if(j <= 4-i)
        {
            row= row+ " ";
        } 
        else
        {
           row = row+"*";
        }
        
    }
     console.log(row)
}

console.log(" ")
console.log(" ")

for(let i=1; i<=4; i++)
{
    let row=" ";
    for(let j=1; j<=5-i; j++)
        {
            row=row+ " "
        }
        for(j=1; j<=i; j++){
           row = row+"*";
        }
     console.log(row)
}

console.log(" ")
console.log(" ")

for(let i=1; i<=26; i++)
{
    let row=" "
    for(let j=1; j<=i; j++){
        let a=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']
        row = row+" "+a[j-1]   
    }
     console.log(row)
}

console.log(" ")
console.log(" ")


let n=5;
for(let i=1; i<=n; i++)
{
    let row=" ";
    for(let j=1; j<=n; j++)
        {
            
        if(i==j || i+j==n+1)
        {
            row= row+ "* ";
        } 
        else
        {
           row = row+"  ";
        }
        
    }
     console.log(row)
}

console.log(" ")
console.log(" ")


let k=5
for(let i=1; i<=4; i++)
{
    let row=" ";
    for(let j=1; j<=4; j++)
        {
            
        if(i==j || i+j==k)
        {
            row= row+ " ";
        } 
        else
        {
           row = row+"* ";
        }
        
    }
     console.log(row)
}

console.log(" ")
console.log(" ")

let c=5
for(let i=1; i<=c; i++)
{
    let row="";
    for(let j=1; j<=c; j++)
        {
            
        if(i==1 || i==c || j==1 || j==c)
        {
            row= row+ "* ";
        } 
        else
        {
           row = row+ "  ";
        }
        
    }
     console.log(row)
}

console.log(" ")
console.log(" ")

let d=5
for(let i=1; i<=d; i++)
{
    let row="";
    for(let j=1; j<=d; j++)
        {
            
        if(i==1 || i==d || j==1 || j==d || i==j || i+j==d+1)
        {
            row= row+ "* ";
        } 
        else
        {
           row = row+ "  ";
        }
        
    }
     console.log(row)
}

