class claculator
{
    //Wihout Parameter and Without Return Type
    public Addition():void  //Static Method
    {
        let a:number=200;  //static input (fixed)
        let b:number=10;
        let c:number=a+b;
        console.log(`Addition: ${c}`)
    }

    //Without Parameter and With Return Type  [Called Function]Krishna
    public Substraction():number  //Non-Static[Instance] method
    {
        let a:number=20; //a is variable
        let b:number=10;
        let c:number=a-b;
        return c;
    }

    //With Parameter and Without Return Type
    public Multification(a:number,b:number):void
    {
        let c:number=a*b;
        console.log(`Mul: ${c}`);
    }

    //With Parameter and With ReturnType

    public Division(a:number,b:number):number
    {
        let c:number=a/b;
        return c;
    }
}

let user=new claculator();
user.Addition();
console.log(`Substraction:`,user.Substraction());
user.Multification(22.3,22.3);
console.log(`Division:`,user.Division(20,5))