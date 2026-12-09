const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;


}
function clearDisplay() {
    display.value = "";

}
function calculate() {
    try {
    display.value = eval (display.value);
    }
    catch(error) {
        display.value = "Error";
    }

}

window.onload = function (){
    const buttons = document.querySelectorAll('#keys button');
    buttons.forEach((button) => {
        const value = buttons.textContent.trim();
        if(value === "=") {
            button.addEventListener("click", calculate);
        }
        else if (value === "C") {
            button.addEventListener("click", clearDisplay);
        }
        else {
            button.addEventListener("click", () => appendToDisplay(value));

        }
    });
};