
const display =  document.querySelector("#display")
display.textContent = "0";

const numberbuttons = document.querySelectorAll(".number");

const operation = document.querySelectorAll(".operator");

const equallbtn = document.querySelector(".equall");

const clearbtn = document.querySelector(".clear");

const decimal = document.querySelector(".decimal");

const backspace = document.querySelector(".backspace");

let currentinput = ""

 numberbuttons.forEach(button =>
  {
    button.addEventListener("click", () => {
      if (display.textContent === "0") {
        display.textContent = button.textContent
      } else {
        display.textContent += button.textContent;
      }
      if (currentinput === "0") {
        currentinput = button.textContent;
      } else {
        currentinput += button.textContent
      } 
        
      display.textContent = currentinput;
    });
 
  });
  
let firstoperator = null;
let currentoperator = null;



operation.forEach(button =>
  {
    button.addEventListener("click", () => {
      if (firstoperator !== null && currentoperator !== null && currentinput !== "") {
        let a = Number(firstoperator);
        let b = Number(currentinput);
        let results = operator(currentoperator, a, b);
        
        firstoperator = results.toString();
        display.textContent = firstoperator + button.textContent ; } else {
        firstoperator = currentinput;
        display.textContent = firstoperator + button.textContent;
        }
         currentoperator = button.textContent;
         currentinput = "";
        
     });
 
  });
  
  
    equallbtn.addEventListener("click", () => {
     let secondoperator = currentinput;
     let a = Number(firstoperator);
     let b = Number(secondoperator);
     let operate = currentoperator;
     
     let results= operator(operate, a, b);
     display.textContent = results;
     
     currentinput = results.toString()
     firstoperator = null;
     secondoperator = null;
     
     });
 
 
  clearbtn.addEventListener("click", () =>  {
   display.textContent = "0";
   firstoperator = null;
   secondoperator = null;
   currentinput = "";
 }); 
 


decimal.addEventListener("click", () => {
  if (!display.textContent.includes(".")) {
    currentinput += "."
    display.textContent = currentinput
  }
});
  
  
backspace.addEventListener("click", () => {
  currentinput = currentinput.slice(0,-1)
  if (currentinput === "") {
    display.textContent = "0";
  } else {
    display.textContent = currentinput;
  }
});
  

function add(a, b) {
  return a + b;
}

function subtract (a, b) {
  return a - b;
}

function multiply(a, b){
  return a * b;
}

function divide (a, b) {
  return a / b;
}


function operator (operate, a, b) {
  
  if (operate === "+") {
    return add(a, b);
  } else if (operate === "-") {
    return subtract(a, b);
  } else if (operate === "×") {
    return multiply(a, b);
  } else if (operate === "÷") {
    if (b === 0) {
      return "error: Cannot divide by 0"} else {
        return divide(a, b);
      }
  } else {
    return "invalid operator";
  }
}
