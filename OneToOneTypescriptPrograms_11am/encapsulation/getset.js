"use strict";
class sbicustomer2 {
    accnum = 12345;
    accname = "Ramesh";
    accbal = 10000;
    getAccnum() {
        return this.accnum;
    }
    getAccname() {
        return this.accname;
    }
    getAccbal() {
        return this.accbal;
    }
    setBal(newbal) {
        this.accbal = newbal;
    }
    setAccname(newname) {
        this.accname = newname;
    }
}
class sbiemployee2 {
    displaysbicustomer2details() {
        let sbicustomer2obj = new sbicustomer2();
        console.log("Account Number : " + sbicustomer2obj.getAccnum());
        console.log("Account Name : " + sbicustomer2obj.getAccname());
        console.log("Account Balance : " + sbicustomer2obj.getAccbal());
        let newbal = 20000;
        sbicustomer2obj.setBal(newbal);
        // console.log("Account Balance after updating : "+sbicustomer2obj.setBal(20000)); 
        console.log("Account Balance after updating : " + sbicustomer2obj.getAccbal());
        let newname = "Suresh";
        sbicustomer2obj.setAccname(newname);
        console.log("Account Name after updating : " + sbicustomer2obj.getAccname());
    }
}
let sbiemployee2obj = new sbiemployee2();
sbiemployee2obj.displaysbicustomer2details();
