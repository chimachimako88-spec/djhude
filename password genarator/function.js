const btnE1 = document.querySelector(".btn");
const inputE1 = document.getElementById("input");
const copyIconE1 = document.querySelector(".fa-copy");
const alertContainerE1 = document.querySelector(".alert-container");
btnE1.addEventListener("click", () => {
  createPassword();
});

copyIconE1.addEventListener("click", () => {
  copyPassword();
  if (inputE1.value) {
    alertContainerE1.classList.remove("active");
    setTimeout(() => {
      alertContainerE1.classList.add("active");
    }, 2000);
  }
});

function createPassword() {
  const chars ="abcdefghijklmNopqrstyvwxyzABCDEFGHIJKLMNOPQRSTYVWXYZ1234567890`~!@#$%^&*()_+{}|"
  const passwordLength = 9;
  let password = "";
  for (let index = 0; index < passwordLength; index++) {
    const randomNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNum, randomNum + 1);
  }
  inputE1.value = password;
  alertContainerE1.innerText = password + " copied";
};

function copyPassword() {
  inputE1.select();
  inputE1.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputE1.value);
};

// changeing of color
const body = document.querySelector("body")

 
function randomlyColor() {
  let red = Math.round(Math.random() * 255)
  let green = Math.round(Math.random() * 255)
  let blue = Math.round(Math.random() * 255)

  let color = `rgb(${red}, ${green}, ${blue})`
  body.style.backgroundColor = color;

  document.querySelector('span')
    .textContent = color;
}

function copyColor() {
  let rgb = document.querySelector('span').textContent
  navigator.clipboard.writeText(rgb);
  alert(rgb)
}

// copying color
document.querySelector(`#i1`)
  .addEventListener('click', copyColor)