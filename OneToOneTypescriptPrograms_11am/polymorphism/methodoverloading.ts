class calcuator
{
    addition(a:number,b:number):number;
    addition(a:number,b:number,c:number):number;

    addition(a:number,b:number,c?:number):number
    {
        if(c!==undefined)
        {
            return a+b+c;
        }
        else
        {
            return a+b;
        }

    }
    
}

let cal=new calcuator();
let add:number=cal.addition(10,20);
console.log(`Addition: ${add}`);