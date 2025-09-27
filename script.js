const input = document.getElementById("result");
document.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () =>
  btn.textContent === "C" ? input.value = "" :
  btn.textContent === "=" ? input.value = eval(input.value) :
  input.value += btn.textContent
));