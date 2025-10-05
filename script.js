let password_range = document.querySelector("#password_length");
let password_value = document.querySelector("#password_value");

password_range.addEventListener("input", () => {
    password_value.textContent = password_range.value;
})


let checkboxes = document.querySelectorAll(".fa-circle");
Array.from(checkboxes).forEach(checkbox => {
    checkbox.addEventListener("click", (e) => {
        if (e.target.classList.contains("fa-circle")) {
            e.target.classList.remove("fa-circle");
            e.target.classList.add("fa-circle-check");
            e.target.nextElementSibling.nextElementSibling.checked = true;
        }
        else {
            e.target.classList.remove("fa-circle-check");
            e.target.classList.add("fa-circle");
            e.target.nextElementSibling.nextElementSibling.checked = false;
        }

    })
})

let lables = document.querySelectorAll(".lab_rw label");
Array.from(lables).forEach(lable => {
    lable.addEventListener("click", (e) => {
        if (e.target.previousElementSibling.classList.contains("fa-circle")) {
            e.target.previousElementSibling.classList.remove("fa-circle");
            e.target.previousElementSibling.classList.add("fa-circle-check");
        }
        else {
            e.target.previousElementSibling.classList.remove("fa-circle-check");
            e.target.previousElementSibling.classList.add("fa-circle");
        }
    })
})

let generate_btn = document.querySelector("#gen_btn");
let password_display = document.querySelector("#password");

generate_btn.addEventListener("click", () => {
    let length = password_range.value;

    let uppercase = document.querySelector("#uppercase").checked;
    let lowercase = document.querySelector("#lowercase").checked;
    let symbol = document.querySelector("#symbol").checked;
    let number = document.querySelector("#number").checked;

    let genPassword = generatePassword(length, uppercase, lowercase, symbol, number);
    password_display.value = genPassword;

})

function generatePassword(length, uppercase, lowercase, symbol, number) {

    let charSet = "";
    let string = "";

    if (uppercase) {
        charSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (lowercase) {
        charSet += "abcdefghijklmnopqrstuvwxyz";
    }
    if (symbol) {
        charSet += "!@#$%^&*()_+";
    }
    if (number) {
        charSet += "0123456789";
    }
    for (let i = 0; i < length; i++) {
        string += charSet.charAt(Math.floor(Math.random() * charSet.length));
    }
    return string;
}








