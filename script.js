const userInput = prompt("Enter marks");
if (marks >= 90){
    console.log("Grade A")
}
else if (marks >= 80)
{
    console.log("Grade B")
}
else if (marks >= 70)
{
    console.log("Grade C")
}

let display = document.getElementByld("display");
//Display numbers and operators
function appendValue(value){
    display.value += value;
}
//Clear display
function clearDisplay(){
    display.value = "";
}
//Delete last character
function deleteLast(){
    display.value = display.value.slice(0,-1);
}
//Calculate result
function calculate(){
    try{
        If(!/^[0-9+\-*/.()]+$/.test(display.value)){
            throw new Error("Invalid");
        }
        
        display.value = Function(
            '"use strict";return ('+ display.value +')'
        )();
        If (!Number.isFinite(Number(display.value))){
            display.value = "Error";
        }
    }catch{
        display.value = "Error


const user = {
    name: "Aman",
    age:25
};

user.city = "Delhi";//add
user.age = 26;    // upadte
delete user.city; //delete

console.log(user);

const user = new Object();-{}
user.name = "Aman";
user.age = 25;

console.log(user)

function User(name) {
    this.name = name;
}
const ul = new User("Aman");
console.log(u1)(

class User{
    constructor(name){
    this.name = name;
    }
}
const user1 = new User("Vanshika");
console.log(user1.name);

class student {
    constructor(name,course){
    this.name = name;
    this.course = course;
    }
    display(){
        console.log{
        this.name +"learns"+ this.course
        };
    }
}

const s1 = new Student("Aman","JS");
s1.display();



