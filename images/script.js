function claculateAge(){
    let year = prompt("Enter your year of birth: ");
    year = parseInt(year);
    let age = 2026 - year;
    document.getElementById("result1").textContent = "you are: " + age;
}

function multiplyTable(){
    let n = prompt("Enter a number");
    n = parseInt(n);
    let table = "";
    for (let i = 1; i <= 10; i++){
        table = table + n + " x " + i + " = " + (n * i) + "<br>";
    }
    document.getElementById("result2").innerHTML = table;
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let message = "";

  if (username == "") {
    message = message + "Please enter your username. ";
  } else if (!username.includes("@")) {
    message = message + "Please add @ to your username. ";
  }
  if (password == "") { 
    message = message + "Please enter your password. ";
  } else if (password.length > 5) {
    message = message + "Password maximum is 5 characters. ";
  }
  if (message == "") {
    message = "Login successful!";
  }
  document.getElementById("message").textContent = message;
}