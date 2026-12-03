
// Mobil menyunun açılıb-bağlanması
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Menyu linkinə klik etdikdə menyunun bağlanması
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// Test sualları
const questions = [
    {
        question: "Elektron ünvan nə üçün istifadə olunur?",
        options: [
            "Şəkil redaktə etmək",
            "Elektron məktub göndərmək",
            "Video montaj etmək"
        ],
        correct: 1
    },
    {
        question: "Elektron ünvanın əsas simvolu hansıdır?",
        options: [
            "#",
            "&",
            "@"
        ],
        correct: 2
    },
    {
        question: "Gmail hansı şirkətə məxsusdur?",
        options: [
            "Google",
            "Microsoft",
            "Apple"
        ],
        correct: 0
    },
    {
        question: "Elektron ünvan yaratmaq üçün ilk olaraq nə etmək lazımdır?",
        options: [
            "Kompüteri söndürmək",
            "Elektron poçt platformasını seçmək",
            "Fayl yükləmək"
        ],
        correct: 1
    },
    {
        question: "Elektron poçt hesabını qorumaq üçün nə etmək lazımdır?",
        options: [
            "Şifrəni hamı ilə bölüşmək",
            "Sadə şifrə seçmək",
            "Güclü şifrə istifadə etmək"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

// Test elementləri
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("quizResult");
const nextButton = document.getElementById("nextQuestion");

// Sualın göstərilməsi
function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${current.question}`;

    optionsElement.innerHTML = "";
    resultElement.textContent = "";

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Nəticəni göstər"
        : "Növbəti sual";

    current.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = option;

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

// Cavabın yoxlanılması
function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const current = questions[currentQuestion];
    const buttons = optionsElement.querySelectorAll(".option");

    if (selectedIndex === current.correct) {
        score++;
        resultElement.textContent = "Əla! Cavabınız doğrudur.";
        resultElement.style.color = "#208343";
    } else {
        resultElement.textContent =
            "Yanlış cavab! Düzgün cavab: " +
            current.options[current.correct];

        resultElement.style.color = "#d33d3d";
    }

    buttons.forEach(function(button, index) {
        button.disabled = true;

        if (index === current.correct) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("wrong");
        }
    });
}

// Növbəti suala keçid və nəticə
nextButton.addEventListener("click", function() {
    if (!answered) {
        resultElement.textContent = "Zəhmət olmasa, əvvəlcə cavab seçin.";
        resultElement.style.color = "#d33d3d";
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Yekun nəticə
function showResult() {
    questionElement.textContent = "Test tamamlandı!";

    optionsElement.innerHTML = `
        <div class="final-result">
            <i class="fa-solid fa-trophy"></i>
            <h2>${score} / ${questions.length}</h2>
            <p>Düzgün cavab sayı</p>
        </div>
    `;

    resultElement.textContent =
        score === questions.length
        ? "Mükəmməl! Bütün suallara düzgün cavab verdiniz."
        : "Testi tamamladınız. Nəticənizi təhlil edə bilərsiniz.";

    nextButton.textContent = "Yenidən başla";
    nextButton.onclick = function() {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    };
}

// İlk sualın göstərilməsi
showQuestion();
