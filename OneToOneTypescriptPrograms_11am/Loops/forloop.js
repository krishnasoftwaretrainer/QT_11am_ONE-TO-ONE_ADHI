"use strict";
/*
for(let i:number=1;i<=100;i++)
{
    console.log(i); //1 2
} */
// for(let i:number=1;i<=100;i--)
// {
//     console.log(i); //1 2
// }
//for(let i:number=1;i<=5;i++)
while (true) {
    const age = 20;
    const weight = 55;
    if (age >= 18) //Outer Condition
     {
        if (weight >= 40) //Inner Condition
         {
            console.log('Eligible to donate Blood'); //TBS 
        }
        else //Inner Condition else block
         {
            console.log('Not eligible to donate blood'); //FBS 
            console.log('Weight is lessthan 40kgs'); //FBS 
        }
    }
    else //Outer Condition else block
     {
        console.log('Not eligible to donate blood'); //FBS 
        console.log('Age is lessthan 18yrs'); //FBS 
    }
}
