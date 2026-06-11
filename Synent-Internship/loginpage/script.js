function login(){

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if(email === "" || password === ""){

        message.innerHTML = "Please fill all fields";

        message.style.color = "red";
    }
    else{

        message.innerHTML = "Login Successful!";

        message.style.color = "green";
    }
}