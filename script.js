document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(email === "admin@gmail.com" &&
       password === "12345")
    {
        alert("Login Successful");
    }
    else
    {
        alert("Invalid Credentials");
    }
});