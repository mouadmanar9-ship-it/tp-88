const btnMessage = document.getElementById("btnMessage");
const message = document.getElementById("message");

btnMessage.addEventListener("click", function () {
  message.textContent = "Bravo ! Le JavaScript fonctionne correctement.";
});