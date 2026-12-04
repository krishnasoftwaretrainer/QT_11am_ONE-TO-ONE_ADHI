"use strict";
let a2 = [[1, 2, 3], [4, 5, 6, 0], [7, 8, 9, 10, 11]];
for (let i = 0; i < a2.length; i++) //Rows
 {
    for (let j = 0; j < a2[i].length; j++) //Columns
     {
        process.stdout.write(a2[i][j] + "   ");
        //console.log(a2[i][j]);
        //console.log(a2);  
    }
    console.log();
}
