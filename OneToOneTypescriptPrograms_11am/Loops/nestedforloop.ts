/*
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5
1	2	3	4	5   */
/*
declare var process: any;
for(let i=1;i<=5;i++)
{
   for(let j=1;j<=3;j++)
    {
        // console.log(j); //println
         //console.log(i);
        //   console.log("Hai");
        // process.stdout.write(j+'\t'); //print');
        //  process.stdout.write('ABCD'+'\t'); 
        process.stdout.write(`   ${i}    `); 
    }
   //console.log(); //println
   process.stdout.write('\n');
}  */

   /*
   1
   1    2
   1    2   3
   1    2   3   4
   1    2   3   4   5
   */
/*
declare var process: any;
for(let i=1;i<=5;i++) //1 2 3 4
{
   for(let j=1;j<=i;j++) //1<=1T 2<=1F; 1<=2T 2<=2T 3<=2F
    {

        // process.stdout.write(`   ${i}    `); 
        process.stdout.write(`  Krishna    `); 
    }
   //console.log(); //println
   process.stdout.write('\n');
} */

   /*
   5    4   3    2    1
   5    4   3    2
   5    4   3
   5    4
   5
   
   */

   declare var process: any;
for(let i=1;i<=5;i++) //1<=5T 2<=5T 3<=5T 4<=5T 5<=5T
{
   for(let j=5;j>=i;j--) //5>=1T 4>=1T 3>=1T 2>=1T 1>=1T 0>=1F
                         //5>=2T 4>=2T 3>=2T 2>=2T 1>=2F
                         //5>=3T 4>=3T 3>=3T 3>=2F
                         //5>=4T 4>=4T 3>=4F
                        // 5>=5T 5>=4F
    {                  //5  4  3  2  1
                       //5  4  3  2  
                       //5  4  3
                       //5  4
                       //5

        process.stdout.write(`   ${j}    `); 

    }
   //console.log(); //println
   process.stdout.write('\n');
   
}
//break;
continue;