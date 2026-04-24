'use strict';
let n, m;
let inputArr = [];
let inputNum = (message) => {
    let number = prompt(message);
    console.log(number);
    if ( number == 'Отмена') return('end');
    while (!Number.isInteger(number*1) || (number =='')) {
        number = prompt('Введи число!');
    } 
    return (number*1);
}
n = inputNum('Введите первое число');
m = inputNum('Введите второе число');
const randomNumber = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m));
let inputNumber =  inputNum('Угадайте число от ' + Math.min(n,m) + ' до ' + Math.max(n,m) + ', введите свой вариант');
while((inputNumber != randomNumber) && (inputNumber != 'end')) {
    if (randomNumber > inputNumber) inputNumber = inputNum('Меньше, введите другой вариант');
    if (randomNumber < inputNumber) inputNumber = inputNum('Больше, введите другой вариант');
}
console.log(inputArr);
if (randomNumber === inputNumber) alert('УГАДАЛИ');
if (inputNumber, n, m === 'end') alert('ВЫХОД');
