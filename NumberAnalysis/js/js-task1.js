const textMenu = document.getElementById("textMenu");
const submit = document.getElementById("subButton");
const resultBlock = document.getElementById("numBlock");
const reg1 = /[A-Za-z]/;
function calculation() {
    const num = Number(textMenu.value);
    resultBlock.textContent = "";
    if(num%2 === 0) {resultBlock.textContent +="Чётное\n";}
    else {resultBlock.textContent +="Нечётное \n";}

    if(num<0) {resultBlock.textContent +="Отрицательное\n";}
    else if(num===0) {resultBlock.textContent += "Нуль\n";}
    else {resultBlock.textContent += "Положительное \n";}


    resultBlock.textContent+=`Длина числа -- ${String(num).length}`;
}
function checked(){
    const text = textMenu.value.trim();
    if(text === "") {
        textMenu.style.borderColor = "red";
    }
    else if(reg1.test(text) === true) {
        textMenu.style.borderColor = "red";
    }
    else {
        textMenu.style.borderColor = "green";
    }
}
submit.addEventListener("click", calculation);
textMenu.addEventListener("blur", checked);