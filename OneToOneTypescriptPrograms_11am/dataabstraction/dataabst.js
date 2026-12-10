"use strict";
class RBI1 //Parent class
 {
    banktimings() {
        console.log("Bank Timings: 9 AM to 5 PM");
    }
}
class SBI1 extends RBI1 //Child class
 {
    rateOfInterest1() {
        console.log("SBI Rate of Interest: 6%");
    }
}
let sbi1 = new SBI1();
sbi1.rateOfInterest1();
sbi1.banktimings();
