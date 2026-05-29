const questions = [
    {
      question: "1. Qual o principal critério para escolher a sua futura profissão?",
      answers: [
        "A) Retorno financeiro",
        "B) Realização pessoal",
        "C) Equilíbrio de vida",
        "D) Impacto social"
      ]
    },
  
    {
      question: "2. Diante das novas tecnologias e da Inteligência Artificial, como você enxerga o futuro do trabalho?",
      answers: [
        "A) Otimista",
        "B) Preocupado",
        "C) Adaptável",
        "D) Indiferente"
      ]
    },
  
    {
      question: "3. Se você pudesse escolher o formato perfeito para o seu primeiro emprego, qual seria?",
      answers: [
        "A) Corporativo clássico",
        "B) Startup/Inovação",
        "C) Empreendedorismo",
        "D) Concurso Público"
      ]
    },
  
    {
      question: "4. Qual dessas competências você acha que é o seu maior superpoder hoje?",
      answers: [
        "A) Comunicação e Relações",
        "B) Raciocínio e Lógica",
        "C) Criatividade e Inovação",
        "D) Liderança e Organização"
      ]
    },
  
    {
      question: "5. O que mais te dá um frio na barriga ao pensar no mercado de trabalho após o terceirão?",
      answers: [
        "A) Escolher a faculdade certa",
        "B) Não conseguir emprego",
        "C) Virar adulto trabalhador",
        "D) Não se sentir preparado"
      ]
    }
  ];
  
  const questionContainer = document.getElementById("question-container");
  const nextBtn = document.getElementById("next-btn");
  const resultContainer = document.getElementById("result");
  const resultText = document.getElementById("result-text");
  const quiz = document.getElementById("quiz");
  
  let currentQuestion = 0;
  let answersChosen = [];
  
  function showQuestion() {
  
    const question = questions[currentQuestion];
  
    questionContainer.innerHTML = `
      <div class="question">
        <h2>${question.question}</h2>
  
        <div class="answers">
          ${question.answers.map(answer => `
            <button class="answer-btn">
              ${answer}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  
    const buttons = document.querySelectorAll(".answer-btn");
  
    buttons.forEach(button => {
  
      button.addEventListener("click", () => {
  
        buttons.forEach(btn => btn.classList.remove("selected"));
  
        button.classList.add("selected");
  
        answersChosen[currentQuestion] = button.innerText;
      });
  
    });
  }
  
  showQuestion();
  
  nextBtn.addEventListener("click", () => {
  
    if(!answersChosen[currentQuestion]){
      alert("Escolha uma resposta!");
      return;
    }
  
    currentQuestion++;
  
    if(currentQuestion < questions.length){
  
      showQuestion();
  
    } else {
  
      showResult();
  
    }
  
  });
  
  function showResult(){
  
    quiz.classList.add("hidden");
    resultContainer.classList.remove("hidden");
  
    let perfil = "";
  
    const respostas = answersChosen.join(" ");
  
    if(respostas.includes("Criatividade") || respostas.includes("Startup")){
      perfil = "Você tem perfil inovador e criativo. Áreas como tecnologia, design, marketing e empreendedorismo combinam com você.";
    }
    else if(respostas.includes("Lógica")){
      perfil = "Você possui perfil analítico. Carreiras em programação, engenharia, dados e tecnologia podem ser ideais.";
    }
    else if(respostas.includes("Comunicação")){
      perfil = "Você tem perfil comunicativo. Profissões ligadas a liderança, vendas, RH e negócios podem se destacar.";
    }
    else{
      perfil = "Você possui um perfil equilibrado e adaptável ao futuro do mercado de trabalho.";
    }
  
    resultText.innerText = perfil;
  }