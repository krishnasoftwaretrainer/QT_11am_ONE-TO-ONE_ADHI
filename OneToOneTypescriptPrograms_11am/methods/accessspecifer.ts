class publicaccessspecifer  //Class-1
{
public name:string="Krishna";  

//public access specifier
public MyName()  //Method-1
{
console.log("My Name is: Krishna");
}

public display()  //Method-2
{
    this.MyName(); //Re-Use
    console.log(this.name);  //Inside Class
}

}

let acc=new publicaccessspecifer();
console.log(acc.name);  //Outside Class
acc.display();
// let acc1=new publicaccessspecifer();
// let acc2=new publicaccessspecifer();

class privateaccessspecifer  //Class-2
{
  private balance:number=1000;  //private access specifier

  public showBalance()  //Method-1
  {
    console.log(`Balance: ${this.balance}`);  //Inside Class
  }
}

let pracc=new privateaccessspecifer();
pracc.showBalance();
//pracc.balance;

class proteaccessspecifer
{
    public  accnum()  //Car 
    {
        console.log(`My acc num:12345`);
    }
}

class bank extends proteaccessspecifer
{
 public dis()  //Car 
 {
    this.accnum();
 }
}

let pro=new bank();
pro.dis();