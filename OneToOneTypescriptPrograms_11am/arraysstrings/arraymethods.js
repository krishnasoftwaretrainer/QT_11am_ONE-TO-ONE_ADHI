"use strict";
let sdeatils = [101, 'Krishna', true];
/*
console.log(sdeatils);
console.log(sdeatils[0]);
console.log(sdeatils[1]);
console.log(sdeatils[2]);
console.log(sdeatils.length);

//Finding the index of an element in the array
console.log(sdeatils.indexOf('Krishna'));
console.log(sdeatils.indexOf(true));
console.log(sdeatils.indexOf('JavaScript'));
console.log(sdeatils.indexOf(102));

//Adding new element to the array at the end
sdeatils.push('JavaScript');
console.log(sdeatils);
console.log(sdeatils.length);

//Adding new element to the array at the beginning
sdeatils.unshift('Testing');
console.log(sdeatils);
console.log(sdeatils.length);

//Removing the last element from the array
sdeatils.pop();
console.log(sdeatils);
console.log(sdeatils.length);

//Removing the first element from the array
sdeatils.shift();
console.log(sdeatils);
console.log(sdeatils.length);

//Checking if an element exists in the array
console.log(sdeatils.includes('Krishna')); //true
console.log(sdeatils.includes('JavaScript')); //false
console.log(sdeatils.includes(101)); //true
console.log(sdeatils.includes(false)); //false
*/
//Adding new element to the array at a specific index
//array.splice(index, deleteCount, newElement);
let arr1 = [1, 2, 3, 4, 5];
arr1.splice(2, 22);
console.log(arr1);
console.log('===========');
// let arr1:number[]=[1,2,3,4,5];
// console.log(arr1);
// //Removing elements from the array at a specific index
// //array.splice(index, numberOfElementsToRemove);
// arr1.splice(1,3);
// console.log(arr1);
