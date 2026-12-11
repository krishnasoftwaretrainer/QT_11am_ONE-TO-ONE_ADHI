//Parent 

interface RBI2  //Interface Class as Parent 
{
rateOfInterest2():void; //Method 
banktimings2():void; //Method

}


//Child 
class SBI2 implements RBI2  //Child class
{
    rateOfInterest2()
    {
        console.log("SBI Rate of Interest: 6%");
    }

    banktimings2()
    {
        console.log("Bank Timings: 10 AM to 5 PM");
    }
}

class HDFC2 implements RBI2  //Child class
{
    rateOfInterest2()
    {
        console.log("HDFC Rate of Interest: 7%");
    }

    banktimings2()
    {
        console.log("Bank Timings: 9 AM to 5 PM");
    }
}

let sbi2=new SBI2();
sbi2.rateOfInterest2();
sbi2.banktimings2();
console.log("---------------------------------------------------");
let hdfc2=new HDFC2();
hdfc2.rateOfInterest2();
hdfc2.banktimings2();