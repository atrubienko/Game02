'use strict';
const yearFunc = (n,m) => {
    let minNumber = Math.min(n, m);
    let maxNumber = Math.max(n, m);
    const arrYear = [];
        while (minNumber <= maxNumber) {
            if (!(minNumber % 400)){
                arrYear.push(minNumber);
                minNumber++;
            } 
            else {
                if (!(minNumber % 4)) {
                    arrYear.push(minNumber);
                    minNumber++;
                }
                else minNumber++;
            }

        }
 return (arrYear);
}   
console.log( yearFunc(2000, 2040));