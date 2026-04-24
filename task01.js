'use strict';
const randomArr = (numberItems) => { 
    const arr = Array.from({length: numberItems}, (item) => item = Math.floor(Math.random() *100)+1);
    return arr;
}
console.log(randomArr(100));
