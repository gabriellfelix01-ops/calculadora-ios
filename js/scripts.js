// dom
const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");
//
// evento principal
buttons.forEach((button) => {
  const value = button.getAttribute("value");
  button.addEventListener("click", () => {
    console.log(button.value);
    if (value === "AC") {
      limparDisplay();
    } else if (value === "=") {
      calcular();
    } else if (value === "%") {
      percentage();
    } else {
      exibirValor(value);
    }
  });
});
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
const calcular = () => {
  const operation = display.textContent;
  const expression = operation
    .replaceAll(",", ".")
    .replaceAll("÷", "/")
    .replaceAll("x", "*")
    .replaceAll("%", "*");
  const result = eval(expression);
  display.textContent = `${result}`.replaceAll(".", ",");
};
const percentage = () => {
  const value = Number(display.textContent.replaceAll(",", "."));
  const result = value / 100;
  display.textContent = `${result}`.replaceAll(".", ",");
};
//
