class gparent3
{
grandfatherCycle()
{
    console.log("Grandfather Cycle");
}
}

class parent3 extends gparent3
{
    fatherBike()
    {
        console.log("Father Bike");
    }
}

class child3 extends parent3
{
childCar()
{
    console.log("Child Car");
}
}

let ch3=new child3();
ch3.grandfatherCycle();
ch3.fatherBike();
ch3.childCar();

console.log("--------------------------");

let pa3=new parent3();
pa3.grandfatherCycle();
pa3.fatherBike();

console.log("--------------------------");
let gp3=new gparent3();
gp3.grandfatherCycle();
