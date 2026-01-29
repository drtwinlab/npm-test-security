import { v4 } from 'uuid';
import PasswordValidator from 'password-validator';

const schema = new PasswordValidator();
// Add properties to it
schema
.is().min(8)                                    // Minimum length 8
.is().max(100)                                  // Maximum length 100
.has().uppercase()                              // Must have uppercase letters
.has().lowercase()                              // Must have lowercase letters
.has().digits(2)                                // Must have at least 2 digits
.has().not().spaces()                           // Should not have spaces
.is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values

console.log("--- Проверка паролей ---");

const userID = v4();
const userPassword = "12345";
const adminPassword = 'validPASS123';
console.log(schema.validate(userID, { list: true }))



/*


const buttons = document.querySelector("#buttons");
const headline = document.querySelector("#headline");
const screenField = document.querySelector("#field");
const cells = document.querySelectorAll(".cell");
let firstPlayer = {};
let secondPlayer = {};


const player = function(name, team) { 

  return function () {
    team = team.toLowerCase();
    if (typeof(team) == "number" || team.length > 1) {return alert("Choose between X or O")}
    return {playerName: name, team: team}
  }();
};

// создать поле для игры в виде массива 3х3
function playField(){
  return function () {
    return {field: [["", "", ""], 
                    ["", "", ""], 
                    ["", "", ""],]
            }
                    } ()
}
let {field} = playField();

// создать пошаговую логику: запрашиваем промптом ход, пушим 0 или 1 в выбранное поле, затем запрашиваем промптом второй ход и пушим
const logTurn = function() {

    function firstTurn(i, j) {
    headline.textContent = `It's your turn, mr. "${secondPlayer.team}"`;  
    return field[i][j] = firstPlayer.team;
    }
    function secondTurn(i, j) {
    headline.textContent = `It's your turn, mr. "${firstPlayer.team}"`;
    return field[i][j] = secondPlayer.team;
    }
   function winCheck() {
    if (
    // Горизонтали
    (field[0][0] !== '' && field[0][0] === field[0][1] && field[0][0] === field[0][2]) ||
    (field[1][0] !== '' && field[1][0] === field[1][1] && field[1][0] === field[1][2]) ||
    (field[2][0] !== '' && field[2][0] === field[2][1] && field[2][0] === field[2][2]) ||
    
    // Вертикали
    (field[0][0] !== '' && field[0][0] === field[1][0] && field[0][0] === field[2][0]) ||
    (field[0][1] !== '' && field[0][1] === field[1][1] && field[0][1] === field[2][1]) ||
    (field[0][2] !== '' && field[0][2] === field[1][2] && field[0][2] === field[2][2]) ||

    // Диагонали
    (field[0][0] !== '' && field[0][0] === field[1][1] && field[0][0] === field[2][2]) ||
    (field[0][2] !== '' && field[0][2] === field[1][1] && field[0][2] === field[2][0])
) {
    return true;
} else {
    return false;
}
   }
   function lastTurnCheck() {
      for(let el of field) {
       if(el.includes("")){return false};
      } return true;
    }

  return {firstTurn, secondTurn, winCheck, lastTurnCheck};
}();
function dataClean(){
  field = [["", "", ""], 
           ["", "", ""], 
           ["", "", ""],]

for (let el of cells) {el.textContent = "";}
screenField.classList.add("remove");
buttons.classList.remove("remove");
}







function startGame() {
let a = 0;
let b = 0;
let c = 0;
let d = 0;
let clickCounter = 0;

screenField.addEventListener("click", (event) => {
clickCounter = ++clickCounter;
if(clickCounter === 0 || clickCounter % 2 === 1) {
event.target.textContent = firstPlayer.team;
a = parseInt(event.target.id[0]);
b = parseInt(event.target.id[1]);

logTurn.firstTurn(a,b)
if (logTurn.winCheck() === true) {logTurn.lastTurnCheck() == true; dataClean(); headline.textContent = "We have a winner! Player 1! Choose X or O to start new game!"; return console.log("We have a winner! Player 1! Choose X or O to start new game!") }
if (logTurn.lastTurnCheck() == true) {dataClean(); headline.textContent = "Ничья!"; return console.log("Ничья!");}



}
else {
      event.target.textContent = secondPlayer.team;
      c = parseInt(event.target.id[0]);
      d = parseInt(event.target.id[1]);
      logTurn.secondTurn(c,d)
      if (logTurn.winCheck() === true) {logTurn.lastTurnCheck() == true; dataClean(); headline.textContent = "We have a winner! Player 2! Choose X or O to start new game!"; return console.log("We have a winner! Player 2! Choose X or O to start new game!")}
      if (logTurn.lastTurnCheck() == true) {dataClean(); headline.textContent = "Ничья!"; return console.log("Ничья!");}
      
}

})
    
}




buttons.addEventListener("click", (event) => {
if (event.target.matches("button")) {
buttons.classList.add("remove");
screenField.classList.remove("remove");
firstPlayer = player("Ivan", event.target.id);
if (event.target.textContent === "X") {secondPlayer = player("Alex", "o");} else {secondPlayer = player("Alex", "x");}
headline.textContent = `It's your turn, mr. "${firstPlayer.team}"`; 
startGame()


}
})


const helloGenerator = function () {

const friend = (name) => "Hi bro " + name;
const boss = (name) => "Good morning, mr. " + name;
const bossW = (name) => "Good morning mrs. " + name;

return {friend, boss, bossW};

}();

console.log(helloGenerator.bossW("Maria"))


const calculator = (function () {
  const add = (a, b) => a + b;
  const sub = (a, b) => a - b;
  const mul = (a, b) => a * b;
  const div = (a, b) => a / b;

  return { add, sub, mul, div };
})();


function createUser(name) {
  const discordName = "@" + name;

  let reputation = 0;
  const getReputation = () => reputation;
  const giveReputation = () => { reputation++; };

  return { name, discordName, getReputation, giveReputation };
}

function createPlayer(name, level) {
  const { getReputation, giveReputation } = createUser(name);

  const increaseLevel = () => { level++; };
  return { name, getReputation, giveReputation, increaseLevel };
}


const josh = createUser("josh");
josh.giveReputation();
josh.giveReputation();

// logs { discordName: "@josh", reputation: 2 }
console.log({
  discordName: josh.discordName,
  reputation: josh.getReputation()
});



function userFactory(userName, lastActivity) {
const userRole = "Regular";

  return function userInfo() {
    return {
      name: userName,
      activity: lastActivity,
      role: userRole,
    }
  } ()
}

const user13 = userFactory("Ann", "11:00");

console.log(user13.name)
console.log(user13.activity)
console.log(user13.role)
console.log(user13)

const user14 = userFactory("Andy", "16:00");
user14.role = "Admin";
console.log(user14.name)
console.log(user14.activity)
console.log(user14.role)
console.log(user14)


function fnum(num1) {
  return function sumNum2(num2) {
    return num1 + num2;
  }
}

const firstNumber = fnum(5);
console.log(firstNumber(5));
function createUser(name) {
const discordName = "@"+name;

return {name, discordName};
 
}

const user = createUser("Rost")
console.log(user)

class User {
  constructor(name) { this.name = name; }
}

console.log(typeof User);


let head = {
  glasses: 1
};

// Создаем table, и СРАЗУ говорим: его родителем будет head
let table = Object.create(head);
table.pen = 3; // Добавляем свойства

// Создаем bed, родителем сразу будет table
let bed = Object.create(table);
bed.sheet = 1;
bed.pillow = 2;

// Создаем pockets, родителем сразу будет bed
let pockets = Object.create(bed);
pockets.money = 2000;

console.log(bed.glasses); // 1



function User(username) {
  this.username = username;
  this.posts = [];
}

User.prototype.writePost = function (text) {this.posts.push(text)};

let userX = new User ("Petja");
userX.writePost("Hi World");
console.log(userX)

let userY = new User ("Maria");

console.log(userX.writePost === userY.writePost)


function Robot(name) {
  this.name = name;
  this.tools = ["Wrench"];
}


Robot.prototype.energy = 50;

const robot1 = new Robot("R2D2");
const robot2 = new Robot("C3PO");


robot1.energy = 100;
robot1.tools.push("Hammer");

// ---------------------------

console.log("Robot 2 Energy:", robot2.energy);
console.log("Robot 2 Tools:", robot2.tools);

console.log("Robot 1 Energy:", robot1.energy);
console.log("Robot 1 Tools:", robot1.tools);


function townInfo(name, people, country) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.name = name;
  this.peoples = people;
  this.country = country;
}

let city1 = new townInfo("Kharkiv", "1.5 M", "Ukraine");


let creature = {breathe: true,};
let human = {speak: true,};
let gamer = {play: true,};

let gamer1 = {uname: "Vasja"};

Object.setPrototypeOf(human, creature);
Object.setPrototypeOf(gamer, human);
Object.setPrototypeOf(gamer1, gamer);


console.log(`It is ${gamer1.uname}, Can it breathe? ${gamer1.breathe}, Can it speak? ${gamer1.speak}, Can it play? ${gamer1.play}.`)

const skills = {
cook: {fish: function () {return console.log("Fish")}, meat: function () {return console.log("Meat")}}
}

function intern (name, id) {this.name = name; this.id = id;}

let newIntern = new intern("Maxim", "1229981");

Object.setPrototypeOf(newIntern, skills);
newIntern.cook = {
    fish: function() {
        console.log("Ой, я сжег рыбу... 🔥");
    }
};
newIntern.cook.fish();

let lena = new intern("Lena", "999");
Object.setPrototypeOf(lena, skills);
lena.cook.fish()



function autoCatalog(brand, model, year, mileage) {
  this.brand = brand;
  this.model = model;
  this.year = year;
  this.mileage = mileage;
}

let auto1 = new autoCatalog("BMW", "220", 2011, 198000)

console.log(auto1.brand)
function BookInfo(title, author, pages, read) {
 if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
this.title = title;
this.author = author;
this.pages = pages;
this.read = read;
return this.info = `${title} by ${author}, ${pages}, ${read}`;

}

let firstBook = new BookInfo("New Vegas", "Arnold G.S", 296, "already read");

console.log(firstBook.info)
let display = document.querySelector("#display");
let button = document.querySelectorAll(".button");
let container = document.querySelector("#container");

function add(a,b) {
  return a+b;
}
function substract(a,b){
  return a-b;
}
function multiply(a,b){
  return a*b;
}
function divide(a,b){
  return a/b;
}

let numArray = [];
let currNumber = "";
let result = 0;

container.addEventListener("click", (el) => {
if(el.target.matches(".button") && (el.target.textContent == "RES")) {display.textContent = ""; numArray = []; } else
if(el.target.matches(".button") && (el.target.textContent == "C")) {display.textContent = display.textContent.slice(0, -1); } else

if(el.target.matches(".button") && (/\d$/.test(el.target.textContent))) {display.textContent += el.target.textContent; currNumber += el.target.textContent;}

if (el.target.matches(".button") && ((el.target.textContent == "+") || (el.target.textContent == "-") || (el.target.textContent == "*") || (el.target.textContent == "/"))) {

display.textContent += el.target.textContent;
numArray.push(parseFloat(currNumber));
  if (el.target.textContent == "+") {result = numArray.reduce((acc,el) => {return acc + el;}, 0)}
  if (el.target.textContent == "-") {result = numArray.reduce((acc,el) => {return acc - el;})}
  if (el.target.textContent == "*") {result = numArray.reduce((acc,el) => {return acc * el;})}
  if (el.target.textContent == "/") {result = numArray.reduce((acc,el) => {return acc / el;})}

display.textContent = result+el.target.textContent;

console.log(result)
currNumber = "";
}


})



const people = [
      {
        name: 'Carly',
        yearOfBirth: 1942,
        yearOfDeath: 1970,
      },
      {
        name: 'Ray',
        yearOfBirth: 1962,
        yearOfDeath: 2011,
      },
      {
        name: 'Jane',
        yearOfBirth: 1912,
        yearOfDeath: 1941,
      },

      {
        name: 'Carly',
        yearOfBirth: 2018,
      },
      {
        name: 'Zombie',
        yearOfBirth: 1018,
      },
    ];
let currentYear = new Date().getFullYear();
const myAddAge = people.map((el) => {
if (!("yearOfDeath" in el)) {
  el.age = currentYear - el.yearOfBirth;
} else {el.age = el.yearOfDeath - el.yearOfBirth;}
return el;

}).sort((a, b) => {return b.age-a.age})

let oldest = myAddAge[0];
delete myAddAge[0].age;

people.map((el) => {
  if ("age" in el) {
    delete el.age;
  }
return el;
});
console.log(oldest);
console.log(people);




function add(a,b) {
  return a+b;
}

function substract(a,b){
  return a-b;
}

function sum(arr){

return arr.reduce((acc, el) => acc + el, 0)
}

function multiply(arr) {
  return arr.reduce((acc, el) => acc*el, 1)
}

function power(base, ex) {

  return base ** ex;
}

function factorial(a) {

if(!(Number.isInteger(a)) || (a<0)) {alert("Factorial must be a number!"); return }
  
if (a===0){
  return 1;
} 
  let fac = 1;
  for (let i=0; i<a; i++){
    fac = (fac*(i+1));
  }
  return fac;

}


const orders = [
  { id: 1, category: "electronics", price: 500, count: 2 },
  { id: 2, category: "clothing", price: 50, count: 5 },
  { id: 3, category: "electronics", price: 1200, count: 1 },
  { id: 4, category: "clothing", price: 30, count: 10 },
  { id: 5, category: "home", price: 100, count: 3 }
];

const summary = orders.reduce((acc,el) => {

if(!(el.category in acc)) {
acc[el.category] = {totalSum: el.price*el.count, totalItems: el.count,}
} else {
acc[el.category] = {totalSum: acc[el.category].totalSum + (el.price*el.count), totalItems: acc[el.category].totalItems + el.count,}

}


return acc; 
}, {})

console.log (summary)


const students = [
  { name: "Иван", grade: "A" },
  { name: "Мария", grade: "B" },
  { name: "Петр", grade: "A" },
  { name: "Ольга", grade: "C" },
  { name: "Анна", grade: "B" }
];
const studentsNotes = students.reduce((acc,el) => {

if(!(el.grade in acc)) {
acc[el.grade] = [];
acc[el.grade].push(el.name);
} else {
  acc[el.grade].push(el.name)
  
}

return acc;
}, {})
console.log(studentsNotes)




const expenses = [
  { category: "Еда", amount: 500 },
  { category: "Транспорт", amount: 100 },
  { category: "Еда", amount: 300 },
  { category: "Транспорт", amount: 50 },
  { category: "Жилье", amount: 10000 }
];

const personalFinance = expenses.reduce ((acc, el) => {

if (!(el.category in acc))
{acc[el.category] = el.amount;} else {acc[el.category] += el.amount;}

return acc;
}, {})

console.log(personalFinance)
const container = document.querySelector("#container");
const button = document.createElement("button");
const buttonContainer = document.querySelector("#setup");
button.textContent = "Set Grid Size";
buttonContainer.appendChild(button);
let boxes = [];
let rows = 16; 
let columns = 16;

function CreateGrid (rows, columns) {
// Create 16x16 Grid
for (let i=0; i<rows; i++){
 boxes[i] = document.createElement("div");
 boxes[i].classList.add("boxRow");
 container.appendChild(boxes[i]);
}
for (let i=0; i<columns; i++){
for (let el of boxes) {
  let newEl = document.createElement("div");
  newEl.classList.add("boxColumn");
  el.appendChild(newEl);
}
}
}

function deleteGrid () {
    for (let row of boxes) {
        row.remove();
    }
    boxes = [];
}

CreateGrid(rows, columns);


// Create Mouse hover Effect
container.addEventListener("mouseover", (event) =>{
if(event.target.matches(".boxColumn")){
event.target.classList.toggle("newColor");
}
})
// Create Button


button.addEventListener("click", ()=>{
let newRows = parseInt(prompt("How many rows it should be?"));
let newCols = parseInt(prompt("How many columns it should be?"));

if (Number.isInteger(newCols) && Number.isInteger(newRows) && (newRows > 0 && newRows <= 100) && (newCols > 0 && newCols <= 100)) {
deleteGrid();
rows = newRows;
columns = newCols;
CreateGrid(rows, columns);
} else return;

})

console.log(boxes[0])




const fname = document.querySelector("#fname");
const sname = document.querySelector("#sname");
const resultname = document.querySelector("#result");
const deleteb = document.querySelector("#generateButton");
const copyButton = document.querySelector("#copyButton");

fname.addEventListener("input", () => {
  resultname.textContent = fname.value + " " + sname.value;
});
sname.addEventListener("input", () => {
  resultname.textContent = fname.value + " " + sname.value;
});

deleteb.addEventListener("click", () => {
  resultname.textContent = "";
  fname.value = ""; 
  sname.value = "";
})

copyButton.addEventListener("click", () => {
const textToCopy = resultname.textContent.toLowerCase();
navigator.clipboard.writeText(textToCopy);
alert("Скопировано: " + textToCopy);
})


const box = document.querySelector("#box");
const container = document.querySelector("#container");

box.addEventListener('click', (event) => {
  console.log("clicked on inner box");
  
});

container.addEventListener('click', (event) => {
  console.log("clicked on outer box");
  event.stopPropagation();
}, {capture: true});

document.addEventListener('click', (event) => {
  console.log("clicked on body");
  
}, {capture: true});



const box = document.querySelector(".box");
function keyCodeToText(key) {
  if (key === 65) {key = "A"; return key} else if (key === 83) {key = "S"; return key}
}

window.addEventListener("keydown", function(e){
box.textContent = keyCodeToText(e.keyCode);

const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
console.log(e.keyCode)
if(e.keyCode !== 65 && e.keyCode !== 83) {return}
audio.currentTime = 0;
box.classList.add("drum");
audio.play();
})

box.addEventListener("transitionend", function(e) {

  box.classList.remove("drum");
})

let itemsArray = [];

const addButton = document.querySelector("#addBtn");
const userInput = document.querySelector("#itemInput");
const shoppingList = document.querySelector("#shoppingList");

addButton.addEventListener("click", () => {
let text = userInput.value.trim();
  if(text === "") {alert ("Enter a product name")} else {
    
   let newItem = document.createElement("li");
   let buttonDelete = document.createElement("button");
   buttonDelete.textContent = "Delete";
   buttonDelete.style.margin = "20px";
   newItem.textContent = text;
   shoppingList.appendChild(newItem);
   newItem.appendChild(buttonDelete);
   itemsArray.push(text);
   localStorage.setItem("items", JSON.stringify(itemsArray));
   userInput.value = "";
  }
})
shoppingList.addEventListener("click", (e) => {
    if (e.target.matches('BUTTON')) {
    e.target.closest("li").remove();}
   })





const message = document.querySelector("#message");
let count = 1;
let opTimer = setInterval(() => {
count -= 0.1;
message.style.opacity = count;

if (count <= 0) {clearInterval(opTimer); console.log("Timer Stopped");  message.remove(); };

}, 100);

let x = 0;
let y = 0;
const box = document.querySelector("#box");

document.addEventListener("keydown", (e) => {
  if(e.code === "KeyW") {y -= 10;} 
    else if(e.code === "KeyS") {y += 10;}
     else if(e.code === "KeyA") {x -= 10;}
      else if(e.code === "KeyD") {x +=10}
box.style.left = x + "px";
box.style.top = y + "px";
})

const clock = document.querySelector("#clock");
let count = 0;
let time = setInterval(() => {
count++;
clock.textContent = count;
if (count %2 ==0) {box.style.background = "red";} else {box.style.background = "blue";}



if (count === 5) {
    clearInterval(time); 
    console.log("Таймер остановлен");
  }
}, 1000);

const myForm = document.querySelector("#myForm");
const userInput = document.querySelector("#myInput");
const resultField = document.querySelector("#result")
myForm.addEventListener("submit", (e) => {e.preventDefault()

if(userInput.value === "") {
  alert("There is no text, please enter something!")
} else {
resultField.textContent = userInput.value;
userInput.value = "";
}
});


const tasks = [
  { text: "Купить молоко", priority: "high" },
  { text: "Погулять с собакой", priority: "low" }
];
const taskList = document.querySelector("#list");

for (let i=0; i<tasks.length; i++) {
taskList.appendChild(document.createElement("li"));
taskList.children[i].textContent = tasks[i].text;
taskList.children[i].setAttribute("data-priority", tasks[i].priority);
}

taskList.addEventListener("click", (e)=>{
  if(e.target.matches("li")) {
    if(e.target.dataset.priority === "low") {
      e.target.style.background = "green";
    } else if (e.target.dataset.priority  === "high") {
      e.target.style.background = "red";
    }
  }
})






const container = document.querySelector("#container");

container.addEventListener("click", (e) => {
  if(e.target.matches("button")) {
    console.log(e.target.dataset.secret);
  }
})


const secondButton = document.querySelector("#two");
const container = secondButton.parentNode;

container.style.backgroundColor = "grey";
secondButton.nextElementSibling.textContent = "Я сосед!";

for (let el of container.children) {
el.style.cssText = "background-color: red;"
}


const buttons = document.querySelectorAll("button");
for (let el of buttons) {
 el.innerHTML = "<a href='https://www.google.com/?hl=de&zx=1766754154110&no_sw_cr=1'>" + el.textContent + "</a>";
}
buttons[0].addEventListener("click", (e) => {e.preventDefault(); console.log("canceled")})



const container = document.querySelector("#container");
const firstButton = document.querySelector("#one");
const secondButton = document.querySelector("#two");
const thirdButton = document.querySelector("#three");

container.addEventListener("click", (e) => {
if (e.target.matches('button')) {
e.target.classList.toggle("active");
}else {
    console.log("Клик не по кнопке (например, между ними)");
  }

})




const firstButton = document.querySelector("#one");
firstButton.addEventListener("click", () => console.log("Button clicked!") );

const secondButton = document.querySelector("#two");
secondButton.addEventListener("click", (e) => e.target.style.backgroundColor = "blue");



const buttons = document.querySelectorAll('button');
for (let el of buttons) {
  el.style.cssText = "cursor: pointer; background-color: white;";
};
for (let el of buttons) {
  el.addEventListener("mouseenter", (e) => {
    if (e.shiftKey) {e.target.style.background = "blue";
    e.target.style.color = "#fffffe";}
  });
};
for (let el of buttons) {
  el.addEventListener("mouseleave", (e) => {
    e.target.style.background = "#fffffe";
    e.target.style.color = "#000001";
  });
};

const container = document.querySelector("#container");

const content = document.createElement("div");

const fancyText = document.createElement("p");
const fancyHeadlineH3 = document.createElement("h3");
const secondContainer = document.createElement("div");
const fancyHeadlineH1 = document.createElement("h1");
const fancyText2 = document.createElement("p");


content.classList.add("content");
content.textContent = "This is the glorious text-content!";
container.appendChild(content);

container.appendChild(fancyText);
container.appendChild(fancyHeadlineH3);

secondContainer.appendChild(fancyHeadlineH1);
secondContainer.appendChild(fancyText2);

container.appendChild(secondContainer);

fancyText.textContent = "Hey I’m red!";
fancyText.style.cssText = "color: red;"
fancyHeadlineH3.textContent = "I’m a blue h3!";
fancyHeadlineH3.style.cssText = "color: blue;"

secondContainer.style.cssText = "border: 1px solid black; background-color: pink;";
fancyHeadlineH1.style.cssText = "padding: 20px;";
fancyHeadlineH1.textContent = "Im in div!";
fancyText2.textContent = "Me TOO!";
fancyText2.style.cssText = "padding: 0 20px;";

const parentContainer = document.querySelector("#container");
const lastParagraph = document.querySelector(".ParagraphTree");
const firstParagraph = document.querySelector(".ParagraphMain")

const div = document.createElement("div");

// Наша уязвимая функция
function sayHello(userName) {
  const container = document.querySelector(".ParagraphMain");

  // ВНИМАНИЕ: Мы используем innerHTML для вставки данных
  let dirtyCode = "Привет, " + userName + "!";
  let cleanCode = DOMPurify.sanitize(dirtyCode, {ALLOWED_TAGS: ["i", "sup"]});
  container.innerHTML = cleanCode;
}
let userName = prompt("What is name");

sayHello(userName)





const parentContainer = document.querySelector("#container");
const lastParagraph = document.querySelector(".ParagraphTree");
const firstParagraph = document.querySelector(".ParagraphMain")

const div = document.createElement("div");

// Наша уязвимая функция
function sayHello(userName) {
  const container = document.querySelector(".ParagraphMain");

  // ВНИМАНИЕ: Мы используем innerHTML для вставки данных
  let dirtyCode = "Привет, " + userName + "!";
  let cleanCode = DOMPurify.sanitize(dirtyCode);
  container.innerHTML = cleanCode;
}
let userName = prompt("What is name");

sayHello(userName)

const parentContainer = document.querySelector("#container");
const lastParagraph = document.querySelector(".ParagraphTree");


const div = document.createElement("div");

parentContainer.insertBefore(div, lastParagraph)
parentContainer.removeChild(lastParagraph)
div.style.cssText = "display: flex; background-color: red; padding: 12px;"


const convertToCelsius = function (fahrenheit) {
  return Math.round((fahrenheit - 32) * (5 / 9) * 10) / 10;
};

const convertToFahrenheit = function (celsius) {
  return Math.round(((celsius * 9) / 5 + 32) * 10) / 10;
};

console.log(convertToFahrenheit(10))


function leapYearChecker (year) {

  if (Number.isInteger(year) && typeof(year) === "number") {
    if((year%4==0) && (year%100==0 && year%400==0)) {console.log("Visokosnii")}
    else { console.log("Ne Visokosnii")}
   } 
  else { console.log("Error, write year correct")}
return year;
}

console.log(leapYearChecker(1600))
typeof(year) == number
function sumAll(numOne, numTwo) {
 
  if (numOne>numTwo) {return console.log("Error!")} else if ((!Number.isInteger(numOne)) || (!Number.isInteger(numTwo))) {return console.log("Error!")} else {
     let sum = 0;
      let arr = [];
    for(let i=numOne; i<=numTwo; i++) {
     sum += i;
     
    }
    return sum;
  }
}
console.log(sumAll(1, 3))



function unique(arr) {
  let result = [];

  for (let str of arr) {
    if (!result.includes(str)) {
      result.push(str);
    }
  }

  return result;
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique(strings) ); // Hare, Krishna, :-O




let orders = [
  { id: 1, items: [10, 20, 35] },
  { id: 2, items: [100, 34] },
  { id: 3, items: [7, 8, 9, 100] }
];


let ordersTotal = orders.reduce(function(acc, el) {
  
  let ordsum = el.items.reduce((a,b)=> a+b,0)
  acc.totalRevenue += ordsum;
  
  acc.bigOrders += el.items.reduce(function(counter, element){
  if (element > 30)  {return ++counter} else return counter
    
    }, 0)

 acc.allItems = el.items.reduce((arr, value) => {
    if (value > 10) arr.push(value);
    return arr;
}, acc.allItems);


  return acc;
}, {totalRevenue: 0, bigOrders: 0, allItems: []})

console.log(ordersTotal)




function orderItemsRowSum(order) {

let total = order.items.reduce((acc, el) => acc + el,0);

  return {
    totalRevenue: total,
  }
}
let totalCount = orders.map(orderItemsRowSum);
totalCount = totalCount.reduce ((acc, el) => acc + el.totalRevenue,0) // сумма всех цен

function getItemsValue(item){
  return {
    items: item.items,
  }
}
function bOrder(order) {
  let totalitem = 0;
  for (let el of order.items) 
    {
    if(el > 30) ++totalitem; 
    }

  return totalitem;
}

let bigOrders = orders.map(bOrder);
bigOrders = bigOrders.reduce((acc, el) => acc + el, 0) // количество заказов, где сумма заказа > 30


function itemsArr(item){
 
  return item.items 
}

let allItems = orders.map(itemsArr)

let newa = []; //// массив всех товаров, но только > 10
for (let el of allItems) {
  for (let inel of el) {
    if(inel>10) {newa.push(inel)}
    
  }
}

let lastInfo = {
  totalRevenue: totalCount,   // сумма всех цен
  bigOrders: bigOrders,      // количество заказов, где сумма заказа > 30
  allItems: newa,      // массив всех товаров, но только > 10
}
console.log(lastInfo)
*/