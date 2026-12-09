import { Chiru } from '../inheritence/sl_Chiru';

class Ramcharan extends Chiru
{
    ChildBike()
    {
        console.log('Pulser Bike');
    }
}

let rc=new Ramcharan();
rc.FatherCar();
rc.ChildBike();