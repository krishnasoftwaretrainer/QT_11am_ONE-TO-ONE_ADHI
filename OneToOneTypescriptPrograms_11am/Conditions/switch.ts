//+ - * /

const num1:number = 20;
const num2:number = 10;

console.log('Select an operation: + - * /');
const operation:string = '=';

switch(operation)
{
    case '+':
        {
            const sum:number = num1 + num2;
            console.log(sum);
            break;
        }

        case '-':
        {
            const sub:number = num1 - num2;
            console.log(sub);
            break;
        }
        case '*':
        {
            const mul:number = num1 * num2;
            console.log(mul);
            break;
        }
        case '/':
        {
            const div:number = num1 / num2;
            console.log(div);
            break;
        }
        default:
        {
            console.log('Invalid operation');
        }
    }