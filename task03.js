'use strict';

const randomArr = (numberItems, n, m, evenOdd) => {
    const arr = Array.from({length: numberItems}, 
    (item) => { 
        let ran = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m));
        if (evenOdd === 'odd') {   
            if (ran % 2) item = ran; else {
               do {
                   ran = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m));
               }
               while (!(ran % 2))
               item = ran;
           }
        }
        if (evenOdd === 'even') {   
            if (!(ran % 2)) item = ran; else {
                   do {
                       ran = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m));
                   }
                   while ((ran % 2))
                   item = ran;
               }
            }
        return item;
    });    
    return arr;
}
console.log(randomArr(100, 0, 100, 'odd')); 

