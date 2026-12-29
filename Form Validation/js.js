const loginMenu = document.getElementById("login");
const passwordMenu1 = document.getElementById("password1");
const passwordMenu2 = document.getElementById("password2");
const emailMenu = document.getElementById("email");
const submit = document.getElementById("reg");
const show1 = document.getElementById("showPass1");

const para1 = document.getElementById("p1");
const para2 = document.getElementById("p2");
const para3 = document.getElementById("p3");
const para4 = document.getElementById("p4");


const regLogin = /.{5,}/;
const regPassword = /.{6,}/;
const regEmail = /[a-zA-Z\d]@([a-zA-Z][.a-z])/;

function passwordShow() {
    if(passwordMenu1.type === "password" && passwordMenu2.type === "password") {
        passwordMenu1.type = "text";
        passwordMenu2.type = "text";
    }
    else {
        passwordMenu1.type = "password";
        passwordMenu2.type = "password";
    }
}
function loginValidation() {
    if(regLogin.test(loginMenu.value)) {
        loginMenu.style.borderColor = "green";
        para1.textContent = " ";
    }
    else if(loginMenu.value === " ") {
        loginMenu.style.borderColor = "red";
        para1.textContent = "Обязательная строка";

    }
    else {
        loginMenu.style.borderColor = "red";
        para1.textContent = "Некорректный формат!";
    }
}
function passwordValidation() {
    if(regPassword.test(passwordMenu1.value) && passwordMenu1.value == passwordMenu2.value) {
        passwordMenu1.style.borderColor = "green";
        para2.textContent = " ";
    }
    else if(passwordMenu1.value === " ") {
        passwordMenu1.style.borderColor = "red";
        para2.textContent = "Обязательная строка";
    }
    else {
        passwordMenu1.style.borderColor = "red";
        para2.textContent = "Некорректный формат!";
    }
}
function passwordValidation1() {
    if(regPassword.test(passwordMenu2.value) && passwordMenu1.value == passwordMenu2.value) {
        passwordMenu2.style.borderColor = "green";
        para3.textContent = " ";
    }
    else if(passwordMenu2.value === " ") {
        passwordMenu2.style.borderColor = "red";
        para3.textContent = "Обязательная строка";
    }
    else {
        passwordMenu2.style.borderColor = "red";
        para3.textContent = "Некорректный формат!";
    }
}
function emailValidation() {
    if(regEmail.test(emailMenu.value)) {
        emailMenu.style.borderColor = "green";
        para4.textContent = " ";
    }
    else if(emailMenu.value === " ") {
        emailMenu.style.borderColor = "red";
        para4.textContent = "Обязательная строка";
    }
    else {
        emailMenu.style.borderColor = "red";
        para4.textContent = "Некорректный формат!";
    }
}
show1.addEventListener("click", passwordShow);
loginMenu.addEventListener("blur", loginValidation);
passwordMenu1.addEventListener("blur", passwordValidation);
passwordMenu2.addEventListener("blur", passwordValidation1);
emailMenu.addEventListener("blur", emailValidation);

