let score = 0;

const scoreSpan = document.getElementById("score");
const button = document.getElementById("clickBtn");

button.addEventListener("click", () => {
  score++;
  scoreSpan.textContent = score;
  
  if (score === 10) {
    alert("Parabéns, você clicou 10 vezes. Sua vida ainda faz sentido 🎉");
  }
});
