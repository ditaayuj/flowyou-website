/*
document.getElementById("signinBtn").addEventListener("click", function () {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // validasi sederhana
    if (email === "" || password === "") {
        alert("Email dan password harus diisi!");
    } 
    else if (!email.includes("@")) {
        alert("Format email tidak valid!");
    } 
    else if (password.length < 6) {
        alert("Password minimal 6 karakter!");
    } 
    else {
        alert("Login berhasil!");
        window.location.href = "index.html";
    }
});

document.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        document.getElementById("signinBtn").click();
    }
});
*/