interface parent1
{
    father1():void;
    
}

interface parent2
{
    father2():void;
}

interface parent3
{
    father3():void;
}

class child implements parent1,parent2,parent3
{
    father1()
    {
        console.log("I am your Father 1");
    }
    father2()
    {
        console.log("I am your Father 2");
    }

    father3()
    {
        console.log("I am your Father 3");
    }
    son1()
    {
        console.log("I am your Son 1");
    }
}

let c=new child();
c.father1();
c.father2();
c.father3();
c.son1();