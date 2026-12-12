//Student Deatails Dynamic Page
import * as readline from 'node:readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('Enter the student HTNO: ', (htnoInput) => {
    rl.question('Enter the student Name: ', (nameInput) => {
        rl.question('Enter the student Marks: ', (marksInput) => {
            rl.question('Enter the student Gender: ', (genderInput) => {
                let htno = Number(htnoInput);
                let sname = nameInput;
                let marks = Number(marksInput);
                let gender = genderInput;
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
