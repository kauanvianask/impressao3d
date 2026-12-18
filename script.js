
const questions = [

    // FASE 1
    {
        phase: 1,
        category: "FUNDAMENTOS",
        question: "O que é a impressão 3D?",
        description: "Vamos começar com o conceito principal.",
        options: [
            "Uma técnica de pintura industrial",
            "Um processo que cria objetos físicos a partir de modelos digitais",
            "Uma máquina que imprime apenas fotografias",
            "Um método de corte de madeira"
        ],
        correct: 1,
        explanation: "A impressão 3D é um processo de fabricação que transforma modelos digitais em objetos físicos, geralmente construindo-os camada por camada."
    },

    {
        phase: 1,
        category: "TECNOLOGIA",
        question: "Qual é o nome da tecnologia de impressão 3D que utiliza filamento plástico derretido?",
        description: "Pense em uma impressora que deposita material em camadas.",
        options: [
            "FDM",
            "LaserJet",
            "Scanner",
            "Offset"
        ],
        correct: 0,
        explanation: "FDM significa Modelagem por Deposição Fundida. A máquina aquece um filamento plástico e deposita o material em camadas."
    },

    {
        phase: 1,
        category: "MATERIAIS",
        question: "Qual material é bastante utilizado em impressoras 3D FDM?",
        description: "É um material plástico utilizado na fabricação de diversos objetos.",
        options: [
            "Vidro líquido",
            "Papelão",
            "PLA",
            "Areia"
        ],
        correct: 2,
        explanation: "O PLA é um dos filamentos mais utilizados na impressão 3D. É conhecido pela facilidade de impressão e por ser produzido a partir de fontes renováveis."
    },

    // FASE 2
    {
        phase: 2,
        category: "PROCESSO INDUSTRIAL",
        question: "Qual é o primeiro passo para fabricar um objeto em uma impressora 3D?",
        description: "Antes de imprimir, precisamos preparar o objeto.",
        options: [
            "Pintar o objeto",
            "Criar ou obter um modelo digital 3D",
            "Embalar o produto",
            "Resfriar a impressora"
        ],
        correct: 1,
        explanation: "Primeiro, é necessário criar ou obter um modelo digital 3D. Depois, ele será preparado para a impressão."
    },

    {
        phase: 2,
        category: "PREPARAÇÃO",
        question: "Para que serve um programa fatiador (slicer)?",
        description: "Ele é essencial para preparar o modelo para impressão.",
        options: [
            "Para dividir o modelo em camadas e gerar instruções para a impressora",
            "Para colorir o objeto automaticamente",
            "Para aumentar o tamanho da impressora",
            "Para derreter o plástico manualmente"
        ],
        correct: 0,
        explanation: "O slicer divide o modelo em camadas e gera instruções, normalmente em G-code, que orientam os movimentos da impressora."
    },

    {
        phase: 2,
        category: "SEGURANÇA",
        question: "Qual atitude é importante durante o uso de uma impressora 3D?",
        description: "Segurança também faz parte da indústria.",
        options: [
            "Tocar no bico aquecido",
            "Deixar a máquina sem qualquer cuidado",
            "Manter a ventilação adequada e evitar contato com partes quentes",
            "Retirar o filamento enquanto a máquina está em movimento"
        ],
        correct: 2,
        explanation: "O bico e a mesa podem atingir temperaturas elevadas. É importante seguir as orientações do fabricante e manter o ambiente adequado."
    },

    // FASE 3
    {
        phase: 3,
        category: "APLICAÇÕES",
        question: "Em qual setor industrial a impressão 3D pode ser utilizada?",
        description: "A tecnologia está presente em diferentes áreas.",
        options: [
            "Somente na fabricação de brinquedos",
            "Somente na produção de alimentos",
            "Somente em escritórios",
            "Medicina, indústria automotiva, engenharia e arquitetura"
        ],
        correct: 3,
        explanation: "A impressão 3D possui aplicações em diversas áreas, como medicina, engenharia, arquitetura, educação e indústria automotiva."
    },

    {
        phase: 3,
        category: "VANTAGENS",
        question: "Qual é uma das principais vantagens da impressão 3D?",
        description: "Pense na flexibilidade de produção.",
        options: [
            "Produzir peças personalizadas com facilidade",
            "Impossibilitar a criação de formatos complexos",
            "Exigir sempre grandes quantidades de produtos",
            "Eliminar todos os custos industriais"
        ],
        correct: 0,
        explanation: "Uma das vantagens é a personalização. É possível produzir peças únicas e formatos complexos sem precisar de moldes tradicionais."
    },

    {
        phase: 3,
        category: "DESAFIO FINAL",
        question: "Uma fábrica precisa criar rapidamente um protótipo de uma peça. Por que escolher a impressão 3D?",
        description: "Última pergunta! Use tudo o que aprendeu.",
        options: [
            "Porque não precisa de nenhum projeto",
            "Porque pode acelerar a criação e os testes de protótipos",
            "Porque todas as peças ficam prontas instantaneamente",
            "Porque não utiliza materiais"
        ],
        correct: 1,
        explanation: "A impressão 3D permite desenvolver protótipos com rapidez, testar ideias e realizar alterações antes da fabricação em larga escala."
    }
];

let currentQuestion = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let answered = false;

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
    currentQuestion = 0;
    score = 0;
    correctCount = 0;
    wrongCount = 0;

    updateScore();
    showScreen(gameScreen);
    loadQuestion();
}

function loadQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("phaseLabel").textContent =
        `FASE 0${q.phase}`;

    document.getElementById("questionCounter").textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;

    document.getElementById("progressBar").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    document.getElementById("category").textContent = q.category;
    document.getElementById("question").textContent = q.question;
    document.getElementById("description").textContent = q.description;

    const optionsContainer = document.getElementById("options");

    optionsContainer.innerHTML = "";

    document.getElementById("feedback").className = "feedback";
    document.getElementById("feedback").textContent = "";

    const nextBtn = document.getElementById("nextBtn");

    nextBtn.disabled = true;
    nextBtn.textContent = currentQuestion === questions.length - 1
        ? "VER RESULTADO →"
        : "PRÓXIMO DESAFIO →";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.innerHTML = `
            <span class="option-letter">
                ${String.fromCharCode(65 + index)}
            </span>
            <span>${option}</span>
        `;

        button.addEventListener("click", () => selectAnswer(index));

        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const options = document.querySelectorAll(".option");

    const feedback = document.getElementById("feedback");

    options.forEach((button, index) => {

        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== q.correct) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === q.correct) {

        score += 100;
        correctCount++;

        feedback.className = "feedback show success";

        feedback.innerHTML = `
            <strong>✓ RESPOSTA CORRETA! +100 PONTOS</strong><br>
            ${q.explanation}
        `;

    } else {

        wrongCount++;

        feedback.className = "feedback show error";

        feedback.innerHTML = `
            <strong>✕ RESPOSTA INCORRETA!</strong><br>
            ${q.explanation}
        `;
    }

    updateScore();

    document.getElementById("nextBtn").disabled = false;
}

function updateScore() {
    document.getElementById("score").textContent = score;
}

function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishGame();
    }
}

function finishGame() {

    document.getElementById("progressBar").style.width = "100%";

    const accuracy = Math.round(
        (correctCount / questions.length) * 100
    );

    document.getElementById("finalScore").textContent = score;

    document.getElementById("correctAnswers").textContent =
        correctCount;

    document.getElementById("wrongAnswers").textContent =
        wrongCount;

    document.getElementById("accuracy").textContent =
        accuracy + "%";

    let message;

    if (accuracy === 100) {
        message = "🏆 Perfeito! Você é um especialista em impressão 3D!";
    } else if (accuracy >= 70) {
        message = "🚀 Excelente trabalho! Você domina os fundamentos!";
    } else if (accuracy >= 40) {
        message = "👏 Muito bem! Continue desenvolvendo seus conhecimentos!";
    } else {
        message = "💡 Continue aprendendo! Cada tentativa é uma evolução!";
    }

    document.getElementById("resultMessage").textContent = message;

    showScreen(resultScreen);
}

function restartGame() {
    startGame();
}

function backHome() {
    showScreen(startScreen);
}
