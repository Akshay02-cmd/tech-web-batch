
//for (let i = 1; i <= 4; i++) 
//{
  //  let row = "";

    //for (let j = 1; j<= 4; j++)
     //{
       // row=row += "* ";
    //}

    //console.log(row);
//}

for(let i = 1; i < 4; i++) {

    let row = " ";
    for(let j = 1; j< 4; j++) 
        {
        if(i==j || i+j==4)
            {
            row=row +"*";
        }else
            {
            row=row +" ";
        }
    }

    console.log(row);
}