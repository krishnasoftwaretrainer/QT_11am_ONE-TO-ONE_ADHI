class hparent
{
    hfatherCar()
    {
        console.log("Father Car");
    }
}

class hchild1 extends hparent
{
    child1Bike()
    {
        console.log("Child1 Bike");
    }
}

class hchild2 extends hparent
{
    child2Bike()
    {
        console.log("Child2 Bike");
    }
}

class hchild3 extends hparent
{
    child3Bike()
    {
        console.log("Child3 Bike");
    }
}

let hch1=new hchild1();
hch1.hfatherCar();
hch1.child1Bike();

console.log("--------------------------");

let hch2=new hchild2();
hch2.hfatherCar();
hch2.child2Bike();

console.log("--------------------------");

let hch3=new hchild3();
hch3.hfatherCar();
hch3.child3Bike();