// let sname:string; //Declaration of string variable
// sname="Krishna"; //Initialization
// sname='Rama'; //Re-initialization
// // console.log("Name is : "+sname);
// // console.log("Name is : ", sname);
// console.log(`Name is : ${sname}`);

//String Methods
//1.String length
// let str1:string='Hello World';
// console.log(str1.length);

// //2.String toUpperCase()->Small to Capital and toLowerCase()->Capital to Small
// let str1:string='Hello World';
// console.log(str1);
// console.log(str1.toUpperCase());
// console.log(str1.toLowerCase());

// //3.charAt()
// let str1:string='Hello World';
// console.log(str1.charAt(2)); //l
// console.log(str1.charAt(7)); //o

//4.charCodeAt()
//  let str1:string='ABCD';
//  console.log(str1.charCodeAt(0)); //65
//  console.log(str1.charCodeAt(1)); //66
//  console.log(str1.charCodeAt(2)); //67
//  console.log(str1.charCodeAt(3)); //68

//5.Index of()
//  let str1:string='ABCD';
//  console.log(str1.indexOf('C')); //2
//  console.log(str1.indexOf('A'));//0
//  console.log(str1.indexOf('E'));//0
//  console.log(str1.indexOf('BCD'));//0

//6.Includes()
//  let str1:string='Hello World';
//  console.log(str1.includes('World')); //true
//  console.log(str1.includes('Krishna')); //false

//7.StartsWith() and endsWith()
// let str1:string='Hello World';
// console.log(str1.startsWith('H'));//true
// console.log(str1.startsWith('K'));//false

// console.log(str1.endsWith('d'));//true
// console.log(str1.endsWith('K'));//false

//8.slice() and substring()
// let str1:string='HelloWorld';
// console.log(str1.slice(3,7)) //lo W
// console.log(str1.slice(0,4)) //lHell
// console.log(str1.substring(3,7)) //lo W

//9.Concat()
// let str1:string='Type ';
// let str2:string='Script';
// console.log(str1.concat(str2));

//10.Replace()
//  let str1:string='Hello World World World';
//   console.log(str1);
//  console.log(str1.replace('World','Hai'));
//  console.log(str1.replaceAll('World','Hai'));

//1.trim()
// let str1:string=' Hello World World World ';
// console.log(str1);
// console.log(str1.trim());

//12.split()
let str1:string='Hello World World World';
console.log(str1);
console.log(str1.split(','));