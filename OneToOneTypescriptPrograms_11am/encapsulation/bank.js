"use strict";
class sbicustomer1 {
    accnum = 12345;
    accname = "Ramesh";
    accbal = 10000;
    dsplay() {
        console.log("Account Number : " + this.accnum);
        console.log("Account Name : " + this.accname);
        console.log("Account Balance : " + this.accbal);
    }
}
let sbicust1 = new sbicustomer1();
sbicust1.dsplay();
