function signin() {
 let username = document.getElementById("email").value;
 let password = document.getElementById("password").value;
 let error = document.getElementById("error");




 if (username === "jennangelin@gmail.com" && password === "HelloSirAbed123") {
   alert("Login successful!");
   window.location.href = "home.html";
 } else {
   error.textContent = "Invalid username or password!";
 }
}
