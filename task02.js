'use strict';
const randomArr = (numberItems, n, m) => {
    const arr = Array.from({length: numberItems}, 
    (item) => item = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m)));
    return arr;
}
console.log(randomArr(100, -100, 2)); 