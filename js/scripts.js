// dom
const buttons = document.querySelectorAll("button")
const display = document.querySelector(".display")
const buttonAc = document.querySelector(".AC")
// 
// evento principal
buttons.forEach(button => {
    const value = button.getAttribute("value")
    button.addEventListener("click", () => {
        exibirValor(value)
        limparDisplay(value)
    })
})
// 
// funcionalidades
const exibirValor = (value) => {
    const valueDisplay = display.textContent
    if(valueDisplay === "0"){
        display.textContent = ""
    }
    display.textContent += value
}
const limparDisplay = (value) => {
    if(value === "AC"){
        display.textContent = "0"
    }
}
// 