// let num1:number=10; 
// let num2:number=30;
// let sum:number=num1+num2;
// console.log(`sum: ${sum}`)
//Dynamic Input
import * as readline from 'node:readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('Enter the first number: ', (input1) => {
    rl.question('Enter the second number: ', (input2) => {
        rl.question('Enter the third number: ', (input3) => {
            let sum = Number(input1) + Number(input2) + Number(input3);
            console.log(`Sum: ${sum}`);
            rl.close();
        });
    });
});
