"use strict";
//+ - * /
const num1 = 20;
const num2 = 10;
console.log('Select an operation: + - * /');
const operation = '=';
switch (operation) {
    case '+':
        {
            const sum = num1 + num2;
            console.log(sum);
            break;
        }
    case '-':
        {
            const sub = num1 - num2;
            console.log(sub);
            break;
        }
    case '*':
        {
            const mul = num1 * num2;
            console.log(mul);
            break;
        }
    case '/':
        {
            const div = num1 / num2;
            console.log(div);
            break;
        }
    default:
        {
            console.log('Invalid operation');
        }
}
