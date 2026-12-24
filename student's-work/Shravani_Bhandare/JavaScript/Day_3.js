for(let i=1; i<=4; i++)
{
    let row = " ";
    for(let j=1; j<=4; j++)
    {
        row =row + '*' +" ";
    }
    console.log(row);
}
console.log(" ");
console.log(" ");

for(let i=1; i<=4; i++)
{
    let row = " ";
    for(let j=0; j<=3; j++)
    {
        row =row+j+" ";
    }
    console.log(row);
}

console.log(" ");
console.log(" ");
for(let i=1; i<=4; i++)
{
    let row = " ";
    for(let j=1; j<=i; j++)
    {
        row =row + "*";
    }
    console.log(row);
}
console.log(" ");
console.log(" ");

for(let i=4; i>=1; i--)
{
    let row = " ";
    for(let j=1; j<=i; j++)
    {
        row =row + '*';
    }
    console.log(row);
}

console.log(" ");
console.log(" ");

for(let i=1; i<=4; i++)
{
    let row = " ";
    for(let j=1; j<=4; j++)
    {
        if(j<=4-i)
        {
            row =row+" ";
        }
        else
        {
            row =row +"*";
        }
    }
    console.log(row);
}
console.log(" ");
console.log(" ");
let arr=['A','B','c','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']
console.log(arr.length)
for(let i=0; i<=25; i++)
{
    let row = " ";
    for(let j=0; j<=i; j++)
    {
        row =row +arr[j]+" ";
    }
    console.log(row);
}
console.log(" ");
console.log(" ");

console.log(" ");
console.log(" ");

for(let i=0; i<=4; i++)
    {
        let row = " ";
        for(let j=0; j<=4; j++)
            {
                if((i==0 || i==4 ||j==0 || j==4))
                    {
                        row =row+"*";
        }
        else
            {
                row =row +" ";
        }
    }
    console.log(row);
}

for(let i=0; i<=3; i++)
{
    let row = " ";
    for(let j=0; j<=3; j++)
    {
        if((i==j || i+j==3))
        {
            row =row+" ";
        }
        else
        {
            row =row +"*";
        }
    }
    console.log(row);
}