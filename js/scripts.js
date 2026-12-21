// dom
const buttons = document.querySelectorAll(".buttons button");
const display = document.querySelector(".display");
const buttonMenu = document.querySelector(".menu");
const viewHistory = document.querySelector("#history");
const closeHistory = document.querySelector(".close-history");
const clearHistory = document.querySelector(".clear");
const historyList = document.querySelector(".ul-list");
//
// evento principal
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("value");
    if (!value) return;
    if (value === "AC") {
      clearDisplay();
    } else if (value === "=") {
      calculate();
    } else if (value === "%") {
      percentage();
    } else if (value === "+/-") {
      changeSign();
    } else {
      displayValue(value);
    }
  });
});
//
// suporte ao teclado
document.addEventListener("keydown", (e) => {
  if ("0123456789+*-,".includes(e.key)) {
    displayValue(e.key);
  } else if (e.key === "/") {
    displayValue("÷");
  } else if (e.key === "%") {
    percentage();
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteNumber();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
//
// ativar e desativar menu
buttonMenu.addEventListener("click", () => {
  viewHistory.classList.toggle("active")
});
closeHistory.addEventListener("click", () => {
  viewHistory.classList.remove("active");
});
clearHistory.addEventListener("click", () => {
  historyList.replaceChildren();
});
//
// funcionalidades
const displayValue = (value) => {
  const valueDisplay = display.textContent;
  if (valueDisplay === "0") {
    display.textContent = "";
  }
  display.textContent += value;
};
const clearDisplay = () => {
  display.textContent = "0";
};
const deleteNumber = () => {
  const operation = display.textContent;
  display.textContent = operation.slice(0, -1) || "0";
};
const calculate = () => {
  const operation = display.textContent;
  try {
    const expression = operation
      .replaceAll(",", ".")
      .replaceAll("÷", "/")
      .replaceAll("x", "*");
    const result = eval(expression);
    display.textContent = `${result}`.replaceAll(".", ",");
    const newElement = document.createElement("li");
    newElement.textContent = `${operation} = ${result}`;
    historyList.appendChild(newElement);
  } catch {
    display.textContent = "ERRO";
  }
};
const percentage = () => {
  const value = Number(display.textContent.replaceAll(",", "."));
  const result = value / 100;
  display.textContent = `${result}`.replaceAll(".", ",");
};
const changeSign = () => {
  const value = display.textContent;
  const number = Number(value.replaceAll(",", "."));
  const result = number * -1;
  display.textContent = `${result}`.replaceAll(".", ",");
};

//
