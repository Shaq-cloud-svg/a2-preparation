//Question 1
let myString = "cars";
let myNumber = 10;
let myBoolean = true;

//Question 2
10 > 9; //true
'4'==4; //true
5<2; //false
"5"===5; //false
4!==9; //true

//Question 3
console.log(`5 * 4=${5 * 4}`);

//Question 4

String(123);
`${123}`;

//Question 5
true && false || !false;

//Question 6
 function isPositive(num) {
    return num > 0;
}
//Question 7
for (let i=0; i<10; i++) {
    console.log(i);
}

let i=0; 
while (i<10) {
    console.log(i);
    i++;
}
//Question 8
let userNumber = Number(prompt("Enter a number:"));
if(userNumber===3||userNumber===13||userNumber%3===0)
{
alert("you meet the criteria");
}
//Question10
let season = prompt("What is your favourite season?");
if (season === "summer") {
    console.log("Summer is great for the beach!");
} else if (season === "winter") {
    console.log("Winter is perfect for skiing!");
} else if (season === "autumn") {
    console.log("Autumn has beautiful colors!");
} else if (season === "spring") {
    console.log("Spring brings flowers!");
}

switch (season) {
    case "summer":
        console.log("Summer is great for the beach!");
        break;
    case "winter":
        console.log("Winter is perfect for skiing!");
        break;
    case "autumn":
        console.log("Autumn has beautiful colors!");
        break;
    case "spring":
        console.log("Spring brings flowers!");
        break;
}
