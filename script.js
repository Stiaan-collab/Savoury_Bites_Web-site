function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    alert("Please fill in your name and email.");
    return false;
  }

  alert("Thank you for your reservation! We'll confirm shortly.");
  return true;
}


function toggleMode() {
  const body = document.body;
  body.classList.toggle("dark-mode");


  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
}


window.onload = function () {
  const savedMode = localStorage.getItem("mode");
  if (savedMode === "dark") {
    document.body.classList.add("dark-mode");
  }
};
