let registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", function () {

    let name = document.getElementById("name").value.trim();
    let dob = document.getElementById("dob").value.trim();
    let genre = document.getElementById("genre").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (name == "") {
        alert("Please enter your name.");
    }
    else if (dob == "") {
        alert("Please enter your date of birth.");
    }
    else if (genre == "") {
        alert("Please enter your favourite genre.");
    }
    else if (mobile == "") {
        alert("Please enter your mobile number.");
    }
    else if (mobile.length != 10) {
        alert("Mobile number must contain 10 digits.");
    }
    else if (email == "") {
        alert("Please enter your email.");
    }
    else if (!email.includes("@")) {
        alert("Please enter a valid email.");
    }
    else if (password == "") {
        alert("Please create a password.");
    }
    else if (password.length < 6) {
        alert("Password must be at least 6 characters.");
    }
    else if (confirmPassword == "") {
        alert("Please confirm your password.");
    }
    else if (password != confirmPassword) {
        alert("Passwords do not match.");
    }
    else {
        alert("Registration Successful!");
    }

});