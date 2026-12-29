const numField1 = document.getElementById("num1");
const numField2 = document.getElementById("num2");
const list = document.getElementById("mathSymbol");
const listArray = document.form1.mathSymbol.options;
const submit = document.getElementById("subButton");
const solution = document.getElementById("solution");
function calculation() {
    const num1 = Number(numField1.value.trim());
    const num2 = Number(numField2.value.trim());
    for(let i=0; i<listArray.length; i++) {
        if(listArray[i].text === "/" & num1===0|num2===0) {
            solution.textContent = "На нуль делить нельзя!"
        }
        else if(listArray[i].selected & listArray[i].text === "+") {
            solution.textContent = num1+num2; 
        }
        else if(listArray[i].selected & listArray[i].text === "*") {
            solution.textContent = num1*num2; 
        }
        else if(listArray[i].selected & listArray[i].text === "-") {
            solution.textContent = num1-num2; 
        }
        else if(listArray[i].selected & listArray[i].text === "/") {
            solution.textContent = num1/num2; 
        }
    }

}
submit.addEventListener("click", calculation);