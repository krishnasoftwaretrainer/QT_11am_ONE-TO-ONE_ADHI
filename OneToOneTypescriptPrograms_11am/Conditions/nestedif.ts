//Blood Donation Eligibility Checker
//age>=18  weight >=40

const age:number=15;
const weight:number=15;

if(age>=18) //Outer Condition
{
    if(weight>=40)  //Inner Condition
    {
        console.log('Eligible to donate Blood');  //TBS 
    }
    else //Inner Condition else block
    {
        console.log('Not eligible to donate blood')  //FBS 
          console.log('Weight is lessthan 40kgs')  //FBS 
    }
}
else   //Outer Condition else block
{
    console.log('Not eligible to donate blood')  //FBS 
          console.log('Age is lessthan 18yrs')  //FBS 
}

