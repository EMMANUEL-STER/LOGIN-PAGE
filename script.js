document.getElementById("loginform").addEventListener("submit", function(event) {
event.preventDefault();

let surname = document.getElementById("surname").value;
let firstname = document.getElementById("firstname").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirmpassword = document.getElementById("confirmpassword").value;

let message = document.getElementById("message"); 

if (password !== confirmpassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not much";
    return;
}

let user = {
    surname: surname,
    firstname: firstname,
    email: email,
    password: password

};

localStorage.setItem("user", JSON.stringify(user));

message.style.color = "green";
message.textContent  = "Registration Successful";

document.getElementById("loginform").reset();
});