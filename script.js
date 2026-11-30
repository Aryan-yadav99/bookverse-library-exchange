let loginBtn = document.getElementById("loginbtn");

loginBtn.addEventListener("click", function () {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email == "") {
        alert("Please enter your email.");
    }
    else if (!email.includes("@")) {
        alert("Please enter a valid email.");
    }
    else if (password == "") {
        alert("Please enter your password.");
    }
    else if (password.length < 6) {
        alert("Password should contain at least 6 characters.");
    }
    else {
        alert("Login Successful!");
        location.href="index.html";
    }
});