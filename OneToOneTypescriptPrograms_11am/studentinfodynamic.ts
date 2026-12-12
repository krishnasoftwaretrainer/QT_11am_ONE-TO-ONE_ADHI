//Student Deatails Dynamic Page

import * as readline from 'node:readline';
declare var process: any;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter the student HTNO: ', (htnoInput: string) => {

    rl.question('Enter the student Name: ', (nameInput: string) => {    

        rl.question('Enter the student Marks: ', (marksInput: string) => {

            rl.question('Enter the student Gender: ', (genderInput: string) => {

                let htno: number = Number(htnoInput);
                let sname: string = nameInput;
                let marks: number = Number(marksInput);
                let gender: string = genderInput;

                //Printing the student details
                console.log('Student Information');
                console.log(`HTNO: ${htno}`);
                console.log(`Student Name: ${sname}`);
                console.log(`Marks: ${marks}`);
                console.log(`Gender: ${gender}`);

                rl.close();
            });
        });
    });
});
