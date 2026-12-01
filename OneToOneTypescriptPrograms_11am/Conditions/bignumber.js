"use strict";
//Find Biggest number of given 3numbers
//10 20 30 , 10 30 20, 30 20 10, 30 30 30
const a = 30;
const b = 30;
const c = 30;
if (a > b) {
    if (a > c) {
        console.log(`a is big: ${a} `);
    }
}
else if (b > c) {
    console.log(`b is big: ${b} `);
}
else {
    console.log(`c is big: ${c} `);
}
