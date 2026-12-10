"use strict";
class calcuator {
    addition(a, b, c) {
        if (c !== undefined) {
            return a + b + c;
        }
        else {
            return a + b;
        }
    }
}
let cal = new calcuator();
let add = cal.addition(10, 20);
console.log(`Addition: ${add}`);
