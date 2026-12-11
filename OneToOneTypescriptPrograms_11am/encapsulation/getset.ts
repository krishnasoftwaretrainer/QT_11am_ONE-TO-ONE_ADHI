class sbicustomer2
{
    private accnum:number=12345;
    private accname:string="Ramesh";
    private accbal:number=10000;

    getAccnum():number
    {
        return this.accnum;
    }

    getAccname():string
    {
        return this.accname;
    }

    getAccbal():number
    {
        return this.accbal;
    }

    setBal(newbal:number):void
    {
        this.accbal=newbal;
    }

    setAccname(newname:string):void
    {
        this.accname=newname;
    }
}

class sbiemployee2
{
    displaysbicustomer2details():void
    {
        let sbicustomer2obj:sbicustomer2=new sbicustomer2();
        console.log("Account Number : "+sbicustomer2obj.getAccnum());
        console.log("Account Name : "+sbicustomer2obj.getAccname());
        console.log("Account Balance : "+sbicustomer2obj.getAccbal());
        
        let newbal:number=20000;
        sbicustomer2obj.setBal(newbal);
      // console.log("Account Balance after updating : "+sbicustomer2obj.setBal(20000)); 
       console.log("Account Balance after updating : "+sbicustomer2obj.getAccbal());

       let newname:string="Suresh";
       sbicustomer2obj.setAccname(newname);
       console.log("Account Name after updating : "+sbicustomer2obj.getAccname());
    }
}

let sbiemployee2obj:sbiemployee2=new sbiemployee2();
sbiemployee2obj.displaysbicustomer2details();