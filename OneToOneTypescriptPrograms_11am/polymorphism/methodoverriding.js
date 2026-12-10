"use strict";
class RBI //Parent
 {
    rateOfInterest() {
        console.log("RBI Rate of Interest: 5%");
    }
}
class SBI extends RBI //Child
 {
    rateOfInterest() {
        console.log("SBI Rate of Interest: 6%");
    }
}
class HDFC extends RBI //Child
 {
    rateOfInterest() {
        console.log("HDFC Rate of Interest: 7%");
    }
}
let sbi = new SBI();
sbi.rateOfInterest();
let hdfc = new HDFC();
hdfc.rateOfInterest();
