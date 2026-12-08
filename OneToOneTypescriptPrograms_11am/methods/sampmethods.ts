class calculator  //Class Declaration
{
public static Addition():void  //Static Method
    {
let a:number=200;  //static input (fixed)
let b:number=10;
let c:number=a+b;
console.log(`Addition: ${c}`)

    }
public Substraction()  //Non-Static[Instance] method
    {
let a:number=20; //a is variable
let b:number=10;
let c:number=a-b;
console.log(`Sub: ${c}`)

    }

    Multiplication()  //Non-Static[Instance] method
    {
let a:number=20; //a is variable
let b:number=10;
let c:number=a*b;
console.log(`Mul: ${c}`)

    }

}
calculator.Addition(); //Static Method Calling
//Keyword objname=new classname();
let cal=new calculator();  //Object Creation
cal.Substraction();
cal.Multiplication();
//cal.Addition();
//calculator.Substraction();
