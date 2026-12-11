 abstract class RBI1  //Parent class
{
    abstract rateOfInterest1():void;
    
    banktimings()
    {
        console.log("Bank Timings: 9 AM to 5 PM");
    } 
    
}

class abc
{
    
}

class SBI1 extends RBI1 //Child class
{
    rateOfInterest1()
    {
    console.log("SBI Rate of Interest: 6%");
    }

    banktimings()
    {
        console.log("Bank Timings: 10 AM to 5 PM");
    }

}

let sbi1=new SBI1();
sbi1.rateOfInterest1();
sbi1.banktimings();