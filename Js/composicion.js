// QUIZ
const buttons = document.querySelectorAll(".options button");
let score = 0;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if(btn.dataset.correct === "true"){
      btn.style.background = "#4caf50";
      score++;
    } else {
      btn.style.background = "#f44336";
    }
    btn.disabled = true;
    checkQuizEnd();
  });
});

function checkQuizEnd(){
  const allDisabled = [...buttons].every(btn => btn.disabled);
  if(allDisabled){
    document.getElementById("quiz-result").innerHTML = `<p>¡Has completado el simulacro! Tu puntaje: ${score} / 2</p>`;
  }
}

// ANIMACIONES SCROLL
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold:0.2, rootMargin:"0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('show'); appearOnScroll.unobserve(entry.target); }
  });
}, appearOptions);
faders.forEach(fader => { appearOnScroll.observe(fader); });
