class sbicustomer1
{
    private accnum:number=12345;
    private accname:string="Ramesh";
    private accbal:number=10000;


    dsplay()
    {
        console.log("Account Number : "+this.accnum);   
        console.log("Account Name : "+this.accname);
        console.log("Account Balance : "+this.accbal);
    }

}

class sbiemployee1
{
    displaycustomer()
    {
        let sbicust1=new sbicustomer1();
        console.log("Account Number : "+sbicust1.accnum);   //Error : Property 'accnum' is private and only accessible within class 'sbicustomer1'.
        console.log("Account Name : "+sbicust1.accname);   //Error : Property 'accname' is private and only accessible within class 'sbicustomer1'.
        console.log("Account Balance : "+sbicust1.accbal);  //Error : Property 'accbal' is private and only accessible within class 'sbicustomer1'.
    }
}

let sbicust1=new sbicustomer1();
sbicust1.dsplay();

//sbicust1.accnum=123456;  //Error : Property 'accnum' is private and only accessible within class 'sbicustomer1'.