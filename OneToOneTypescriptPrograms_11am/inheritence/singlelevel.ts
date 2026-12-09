export class parent
{
father()
{
console.log("Father:Car")
}
}


class child extends parent
{
son()
{
    console.log('son:Bike')
}
}

let ch=new child();
ch.father();
ch.son();

