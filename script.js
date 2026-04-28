const btn = document.getElementById("statustrigger");
const msg = document.getElementById("mesg");

const checkRequirement = () => {
  let dogname = document.getElementById("dogname").value;
  let dogAge = Number(document.getElementById("age").value);

  if (!dogname || !dogAge) {
    msg.textContent = "Please enter both name and age!";
    msg.style.color = "#d9534f"; // red for error
  } else if (dogAge < 6) {
    msg.textContent = `Sorry Your ${dogname} is not ready`;
    msg.style.color = "#d9534f"; // red
  } else {
    msg.textContent = `Your ${dogname} is ready`;
    msg.style.color = "#2e8b57"; // green
  }

  msg.classList.add("show");
  setTimeout(() => msg.classList.remove("show"), 900);
};

btn.addEventListener("click", checkRequirement);
