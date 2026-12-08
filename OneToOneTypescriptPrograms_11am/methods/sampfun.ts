function Addition()  //Without Parameters

{
//Body;
let a:number=200;  //static input (fixed)
let b:number=10;
let c:number=a+b;
console.log(`Addition: ${c}`)
}

function Sub() //Without Parameters

{
//Body;
let a:number=20; //a is variable
let b:number=10;
let c:number=a-b;
console.log(`Sub: ${c}`)
}
//Code
function Mul(a:number,b:number) //Parameters or Argumnets
{
let c:number=a*b;
console.log(`Mult ${c}`)
}

function sdeatails(htno:number,name:string,result:boolean)
{
console.log(`HTNO: ${htno}`);
console.log(`SName: ${name}`);
console.log(`Result: ${result}`)
}

function Ramesh()
{
    let htno1:number=101;
    let sname:string='Ramesh';
    let result:boolean=true;
    console.log(`HTNO: ${htno1}`);
    console.log(`Name: ${sname}`);
    console.log(`Result:${result}`)

}
//Execution
Addition();
Sub();
Sub();
Mul(20,10);
Mul(200,100);
sdeatails(123,'Krishna',true);
Ramesh();
//sdeatails();
//sdeatails();