'use strict';
let n, m;
let attemptValue;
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
alert('Игра "Угадай число", укажите интервал, а для выхода введите "Отмена"');
n = inputNum('Введите первое число');
if (n != 'end') {
m = inputNum('Введите второе число');
if (m != 'end') {
attemptValue = Math.round((Math.max(n,m) - Math.min(n,m)) * 0.3);
console.log(attemptValue);
const randomNumber = Math.floor(Math.random() * (Math.max(n,m) - Math.min(n,m) + 1))+(Math.min(n,m));
console.log(randomNumber);
attemptValue = Math.round((Math.max(n,m) - Math.min(n,m)) * 0.3);
attemptValue = Math.round((Math.max(n,m) - Math.min(n,m)) * 0.3);
inputArr.push(inputNum('Угадайте число от ' + Math.min(n,m) + ' до ' + Math.max(n,m) + ', введите свой вариант. Количество попыток:' + attemptValue));
console.log(inputArr);
while((inputArr[inputArr.length - 1] != randomNumber) && (inputArr[inputArr.length - 1] != 'end') && (attemptValue != inputArr.length)) {
    while (inputArr[inputArr.length - 1] == inputArr[inputArr.length - 2])  {
        inputArr.pop();
        inputArr.push(inputNum('Это число уже вводили, попытка не считается, введите новое'));
    }
    if (randomNumber > inputArr[inputArr.length - 1]) inputArr.push(inputNum('Ваше число меньше, введите другой вариант. Попыток осталось: ' + (attemptValue - inputArr.length)));
    if (randomNumber < inputArr[inputArr.length - 1]) inputArr.push(inputNum('Ваше число больше, введите другой вариант. Попыток осталось: ' + (attemptValue - inputArr.length)));
}
if (randomNumber === inputArr[inputArr.length - 1]) alert('УГАДАЛИ');
if (attemptValue == inputArr.length) alert('ПРОИГРАЛ');
}
else alert('ВЫХОД');
}
else alert('ВЫХОД');
