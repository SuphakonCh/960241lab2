
console.log(Math.pow(2, 100));
console.log(Math.PI * Math.pow(1000, 2));



function random(x, y) {
    let max = y * 100;
    let min = x * 100;

    let randomInt = Math.floor(Math.random() * (max - min + 1)) + min;
    
    return (randomInt / 100).toFixed(2);
}
console.log(random(-1, 3));

for (let i = 0; i < 10; i = i + 1) {
    document.getElementById("demo").innerHTML = document.getElementById("demo").innerHTML + "I am bad.<br />";
}

function myFunction() {
    let text = document.getElementById("demo").innerHTML;
    let newText = text.replaceAll("bad", "good");

    document.getElementById("demo").innerHTML = newText;
}

const d1 = new Date('2024-01-01');
const d2 = new Date();

const calculateDays = (start, end) => {
let timeDiff = end - start;

let daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

return daysDiff;
}

console.log(calculateDays(d1, d2)+"วัน");

const birthDate = new Date('2003-01-01');

const calculateAge = (d1) =>{
    let birthyear = d1.getFullYear();
    let today = new Date();
    let currentyear = today.getFullYear();
    let age = currentyear - birthyear;

    return age;
}

console.log(calculateAge(birthDate)+"ปี");

function task1() {
setTimeout(function() {
    console.log("This is task 1");
    task2();
}, 500);
}

function task2() {
    console.log("This is task 2");
    task3();
}

function task3() {
    setTimeout(function() {
        console.log("This is task 3");
    }, 1000);
}

task1();
