let a = 20;
let b = 10;
console.log("Addition:",a+b);
console.log("Subtraction:",a-b);
console.log("Multiplicaton:",a*b);
console.log("Division:",a/b);
console.log("Remainder",a%b);

//assignment
let x = 10;
x += 5;
console.log("Assignment:",x);
console.log("Greater:", a > b);
console.log("Equal:",a == b);
// conditional statement

let age = 30;
if(age >= 25){
    console.log("You are eligible");
}else{
        console.log("You are not eligible");
    }

    // if else if else 

        let marks = 65;
        if(marks >= 75){
            console.log("A Grade");
        }
            else if (marks >= 60){
                console.log("B Grade");
            }
                else if(marks >= 40 ){
                    console.log("C Grade");

                    }
                    else{
                        console.log("Fail");
                    }

                    //loop

                    for (let i = 1; i<=10; i++);
                    console.log("I Love My Familyy")

                    //function
                     function myDetail(){
                        console.log("My name is Anuja");
                        console.log("I am learning Java Script");
                            console.log("I am B.sc IT Student");
                     }
                     myDetail();

                     function greet (name){
                        console.log("Hello" +  name);
                        
                     }
                     greet("Anuja");
                     greet("Prishpi");
                     greet("Mayuri");

                     let addition = function(a, b) {
    return a + b;
};

console.log(addition(15, 5));
console.log(addition(20, 10));


// Array 


                     
// Array
let fruits = ["Apple", "Mango"];

// push() - Add new value
fruits.push("Banana");

console.log("After Push:", fruits);

// pop() - Remove last value
fruits.pop();

console.log("After Pop:", fruits);

// length - Count values
console.log("Total Fruits:", fruits.length);

// string method 


let message = "Hello Anujaaaa";
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.length);
console.log(message.includes("Anujaaa"));
let name = "  Anujaaaa  ";
console.log(name.trim());


// number method 

let price = 99.567;
console.log("Fixed:", price.toFixed(2));

let d = "100";
console.log("Number:", Number(x) + 50);

let e = "25.75";
console.log("ParseInt:", parseInt(a));

//DOM
let title = document.querySelector("#heading");
let text = document.querySelector(".message");

title.innerHTML = "Welcome Anuja!";
text.innerHTML = "I am learning DOM!";

title.style.color = "blue";
text.style.color = "green";

let items = document.getElementsByClassName("fruits");
console.log(items[0]);
console.log(items[1]);
console.log(items[2]);

items[0].style.color = "red";
items[1].style.color = "green";
items[2].style.color = "orange";

//button
let button = document.querySelector("#btn");
let heading = document.querySelector("#heading");

button.addEventListener("click", function() {

    heading.innerHTML = "Welcome to JavaScript!";

});


//javascript for validation
function checkForm(){
    let name = document.getElementById("username").value;
    if(name == ""){
        document.getElementById("result").innerText="Please enter your name ";

    }
    else{
        document.getElementById("result").innerText="Form Submmited Successfully!"
    }
}
// call back

function paymentSuccess(){
    console.log("Payment Successull !");

}
function makePayment(callback){
    console.log("Processing payment...");

    callback();

}
makePayment(paymentSuccess);


function sendMessage(){
    console.log("Message sent successfully!");

}
function send(callback){
    console.log("Sending message");
    callback();
}
send(sendMessage);
                
// foreach

let color = ["Red", "Blue", "Green"];

color.forEach(function(color) {

    console.log(color);
});          

let prices = [1000, 2000, 500];

let finalPrices = prices.map(function(price) {
    return price + 100;
});

console.log(finalPrices);

//resuce method

console.log("Hello anujaa");
setTimeout(function(){
    console.log("Welcome Anujaa");
    
},3000);
console.log("Good Morning");
let count = 0;

let timer = setInterval(function() {
    console.log("Learning JavaScript");

    count++;

    if (count === 5) {
        clearInterval(timer);
        console.log("Timer Stopped!");
    }

}, 2000);
//error handling

try {
    console.log("Program Started");

    let data = JSON.parse("{name: Anuja}");

    console.log(data);

} catch (error) {
    console.log("Something went wrong!");
}

console.log("Program Completed");


let order = new Promise(function(resolve, reject) {

    let payment = true;

    if (payment) {
        resolve("Order Successful!");
    } else {
        reject("Payment Failed!");
    }

});

order.then(function(message) {
    console.log(message);
});

order.catch(function(error) {
    console.log(error);
});


//fetch api

async function getUsers() {

    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Something went wrong!");
    }
}

getUsers();
        




