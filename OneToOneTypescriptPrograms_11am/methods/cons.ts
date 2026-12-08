class constructor1 
    {
        // browserconfig()
        // {
        //     console.log(`Opening Browser`);
        // }

       constructor(name:string)
        {
            console.log(`Opening Browser`);
            console.log(`My Name is: ${name}`);
        }

        validLogin()
        {
            console.log(`Validating Login`);
        }

        InvalidLogin()
        {
            console.log(`Invalidating Login`);
        }

        BlankLogin()
        {
            console.log(`Blank Login`);
        }

    }

    let cons=new constructor1('Ramesh');
    //cons.browserconfig();
    //cons.browserconfig();
    cons.InvalidLogin();

    //cons.browserconfig();
    cons.BlankLogin();
    cons.validLogin();

    