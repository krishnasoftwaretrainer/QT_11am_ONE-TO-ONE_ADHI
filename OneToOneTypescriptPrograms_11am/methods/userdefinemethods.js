"use strict";
class claculator {
    //Wihout Parameter and Without Return Type
    Addition() {
        let a = 200; //static input (fixed)
        let b = 10;
        let c = a + b;
        console.log(`Addition: ${c}`);
    }
    //Without Parameter and With Return Type  [Called Function]Krishna
    Substraction() {
        let a = 20; //a is variable
        let b = 10;
        let c = a - b;
        return c;
    }
    //With Parameter and Without Return Type
    Multification(a, b) {
        let c = a * b;
        console.log(`Mul: ${c}`);
    }
    //With Parameter and With ReturnType
    Division(a, b) {
        let c = a / b;
        return c;
    }
}
let user = new claculator();
user.Addition();
console.log(`Substraction:`, user.Substraction());
user.Multification(22.3, 22.3);
console.log(`Division:`, user.Division(20, 5));
