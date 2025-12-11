class User {
  constructor(name, email, isLoggedIn = false) {
    this.name = name;
    this.email = email;
    this.isLoggedIn = isLoggedIn;
  }

  toggleLoginStatus() {
    this.isLoggedIn = !this.isLoggedIn;
  }

  login() {
    return `Welcome, ${this.name}`;
  }

  logout() {
    return "See ya next time!";
  }
}

const form = document.querySelector("form");
const messageDiv = document.querySelector(".message");

function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

function showMessage(text) {
  const p = document.createElement("p");
  p.textContent = text;
  messageDiv.appendChild(p);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  messageDiv.innerHTML = "";

  const email = form.email.value.trim();
  const name = form.name.value.trim();

  if (name === "" || email === "") {
    showMessage("All fields are required!");
    return;
  }

  if (!email.includes("@") || email.endsWith("@")) {
    showMessage("Please enter a valid email address!");
    return;
  }

  const user = new User(name, email);
  user.toggleLoginStatus();
  saveUser(user);

  const h1 = document.createElement("h1");
  h1.textContent = user.login();

  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "logout";

  messageDiv.appendChild(h1);
  messageDiv.appendChild(logoutBtn);

  logoutBtn.addEventListener("click", function () {
    user.toggleLoginStatus();
    saveUser(user);

    h1.textContent = user.logout();
    W;
    logoutBtn.remove();
  });

  form.reset();
});
