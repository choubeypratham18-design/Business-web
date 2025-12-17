const user = JSON.parse(localStorage.getItem("user"));

window.onload = () => {
  const avatar = document.getElementById("userAvatar");
  const loginBtn = document.getElementById("loginBtn");

  if (user && avatar && loginBtn) {
    avatar.innerText = user.name.charAt(0).toUpperCase();
    avatar.style.display = "flex";
    loginBtn.style.display = "none";
  }
};

function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Account created successfully!");
  window.location.href = "index.html";
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
    alert("Invalid login credentials");
    return;
  }

  alert("Login successful!");
  window.location.href = "index.html";
}

function googleLogin() {
  const fakeGoogleUser = {
    name: "Google User",
    email: "googleuser@gmail.com"
  };

  localStorage.setItem("user", JSON.stringify(fakeGoogleUser));
  window.location.href = "index.html";
}

function logout() {
  if (confirm("Logout?")) {
    localStorage.removeItem("user");
    window.location.reload();
  }
}
