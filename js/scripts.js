// dom
const buttons = document.querySelectorAll(".buttons button");
const display = document.querySelector(".display");
//
// evento principal
buttons.forEach((button) => {
  const value = button.getAttribute("value");
  button.addEventListener("click", () => {
    if (value === "AC") {
      limparDisplay();
    } else if (value === "=") {
      calcular();
    } else if (value === "%") {
      percentage();
    }
    else if (value === "+/-"){
        changeSign()
    } 
    else {
      exibirValor(value);
    }
  });
});
//
// suporte ao teclado
document.addEventListener("keydown", (e) => {
    if("0123456789+*-,".includes(e.key)){
        exibirValor(e.key)
    }
    else if(e.key === "/"){
        exibirValor("÷")
    }
    else if (e.key === "%"){
        percentage()
    }
    else if (e.key === "Enter"){
        calcular()
    }
    else if (e.key === "Backspace"){
        deleteNumber()
    }
    else if (e.key === "Escape"){
        limparDisplay()
    }
})
// 
// funcionalidades
const exibirValor = (value) => {
  const valueDisplay = display.textContent;
  if (valueDisplay === "0") {
    display.textContent = "";
  }
  display.textContent += value;
};
const limparDisplay = () => {
  display.textContent = "0";
};
const deleteNumber = () => {
    const operation = display.textContent
    display.textContent = operation.slice(0, -1) || "0"
}
const calcular = () => {
  const operation = display.textContent;
  const expression = operation
    .replaceAll(",", ".")
    .replaceAll("÷", "/")
    .replaceAll("x", "*")
  const result = eval(expression);
  display.textContent = `${result}`.replaceAll(".", ",");
};
const percentage = () => {
  const value = Number(display.textContent.replaceAll(",", "."));
  const result = value / 100;
  display.textContent = `${result}`.replaceAll(".", ",");
};
const changeSign = () => {
    const value = display.textContent
    const number = Number(value.replaceAll(",","."))
    const result = number * -1
    display.textContent = `${result}`.replaceAll(".",",")
}
//
