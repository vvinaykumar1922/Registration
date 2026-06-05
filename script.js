function register(){

    let name =
    document.getElementById("name").value;

    let father =
    document.getElementById("father").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    localStorage.setItem("studentName",name);
    localStorage.setItem("fatherName",father);
    localStorage.setItem("email",email);
    localStorage.setItem("password",password);

    alert("Registration Successful");

    window.location.href="index.html";
}

function login(){

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    let savedEmail =
    localStorage.getItem("email");

    let savedPassword =
    localStorage.getItem("password");

    if(
        email===savedEmail &&
        password===savedPassword
    ){
        window.location.href="love.html";
    }
    else{
        alert("Invalid Email or Password");
    }
}