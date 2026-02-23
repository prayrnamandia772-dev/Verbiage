/*
  This file powers all pages.
  We keep data and functions in one place so beginners can follow the logic.
*/

const STORAGE_KEY = "verbiageProgress";
const SELECTED_COURSE_KEY = "verbiageCourse";
const SELECTED_LESSON_KEY = "verbiageLesson";

// Vocabulary data for each course and lesson.
const lessonsData = {
  English: {
    1: [
      { word: "Hello", meaning: "A friendly greeting." },
      { word: "Book", meaning: "Something you read." },
      { word: "Water", meaning: "A drink that keeps you hydrated." }
    ],
    2: [
      { word: "Happy", meaning: "Feeling joy." },
      { word: "Street", meaning: "A road in a town or city." },
      { word: "Teacher", meaning: "A person who helps you learn." }
    ],
    3: [
      { word: "Travel", meaning: "To go from one place to another." },
      { word: "Family", meaning: "People related to you." },
      { word: "Morning", meaning: "The early part of the day." }
    ]
  },
  Spanish: {
    1: [
      { word: "Hola", meaning: "Hello." },
      { word: "Libro", meaning: "Book." },
      { word: "Agua", meaning: "Water." }
    ],
    2: [
      { word: "Feliz", meaning: "Happy." },
      { word: "Calle", meaning: "Street." },
      { word: "Maestro", meaning: "Teacher." }
    ],
    3: [
      { word: "Viajar", meaning: "To travel." },
      { word: "Familia", meaning: "Family." },
      { word: "Mañana", meaning: "Morning." }
    ]
  },
  French: {
    1: [
      { word: "Bonjour", meaning: "Hello." },
      { word: "Livre", meaning: "Book." },
      { word: "Eau", meaning: "Water." }
    ],
    2: [
      { word: "Heureux", meaning: "Happy." },
      { word: "Rue", meaning: "Street." },
      { word: "Professeur", meaning: "Teacher." }
    ],
    3: [
      { word: "Voyager", meaning: "To travel." },
      { word: "Famille", meaning: "Family." },
      { word: "Matin", meaning: "Morning." }
    ]
  }
};

// Quiz data (course-neutral for simplicity).
const quizQuestions = [
  {
    question: "What is the meaning of 'Hola'?",
    options: ["Goodbye", "Hello", "Please"],
    answer: "Hello"
  },
  {
    question: "Which word means 'book' in French?",
    options: ["Livre", "Rue", "Eau"],
    answer: "Livre"
  },
  {
    question: "What does 'Viajar' mean?",
    options: ["To travel", "To drink", "To teach"],
    answer: "To travel"
  }
];

function getProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : { completedLessons: [] };
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function updateProgressText() {
  const progressText = document.getElementById("progressText");
  if (!progressText) return;

  const progress = getProgress();
  const completedCount = progress.completedLessons.length;

  if (completedCount === 0) {
    progressText.textContent = "No lesson completed yet. Start Lesson 1!";
    return;
  }

  progressText.textContent = `You completed ${completedCount} lesson(s): ${progress.completedLessons.join(", ")}`;
}

function setupCourseButtons() {
  const buttons = document.querySelectorAll(".course-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.setItem(SELECTED_COURSE_KEY, button.dataset.course || "English");
      localStorage.setItem(SELECTED_LESSON_KEY, "1");
    });
  });
}

function setupCoursePage() {
  const courseTitle = document.getElementById("courseTitle");
  if (!courseTitle) return;

  const selectedCourse = localStorage.getItem(SELECTED_COURSE_KEY) || "English";
  courseTitle.textContent = `Course: ${selectedCourse}`;

  const lessonLinks = document.querySelectorAll(".lesson-link");
  lessonLinks.forEach((link) => {
    link.addEventListener("click", () => {
      localStorage.setItem(SELECTED_COURSE_KEY, selectedCourse);
      localStorage.setItem(SELECTED_LESSON_KEY, link.dataset.lesson || "1");
    });
  });
}

function createAudioButton(word) {
  const button = document.createElement("button");
  button.className = "audio-btn";
  button.type = "button";
  button.textContent = "🔊 Audio";

  // Placeholder behavior for now.
  button.addEventListener("click", () => {
    alert(`Audio placeholder for: ${word}`);
  });

  return button;
}

function setupLessonPage() {
  const lessonTitle = document.getElementById("lessonTitle");
  const lessonCourse = document.getElementById("lessonCourse");
  const vocabContainer = document.getElementById("vocabContainer");
  const nextLessonBtn = document.getElementById("nextLessonBtn");
  const completeLessonBtn = document.getElementById("completeLessonBtn");

  if (!lessonTitle || !lessonCourse || !vocabContainer || !nextLessonBtn || !completeLessonBtn) return;

  const selectedCourse = localStorage.getItem(SELECTED_COURSE_KEY) || "English";
  const selectedLesson = Number(localStorage.getItem(SELECTED_LESSON_KEY) || "1");
  const lessonWords = lessonsData[selectedCourse][selectedLesson] || [];

  lessonTitle.textContent = `Lesson ${selectedLesson} Vocabulary`;
  lessonCourse.textContent = `Course: ${selectedCourse}`;

  vocabContainer.innerHTML = "";
  lessonWords.forEach((item) => {
    const card = document.createElement("article");
    card.className = "word-card";

    const word = document.createElement("h3");
    word.textContent = item.word;

    const meaning = document.createElement("p");
    meaning.textContent = item.meaning;

    card.appendChild(word);
    card.appendChild(meaning);
    card.appendChild(createAudioButton(item.word));
    vocabContainer.appendChild(card);
  });

  const nextLessonNumber = selectedLesson >= 3 ? 1 : selectedLesson + 1;
  nextLessonBtn.addEventListener("click", () => {
    localStorage.setItem(SELECTED_LESSON_KEY, String(nextLessonNumber));
  });

  completeLessonBtn.addEventListener("click", () => {
    const progress = getProgress();
    const lessonTag = `${selectedCourse} - Lesson ${selectedLesson}`;

    if (!progress.completedLessons.includes(lessonTag)) {
      progress.completedLessons.push(lessonTag);
      saveProgress(progress);
      updateProgressText();
      alert("Great job! Lesson marked complete.");
    } else {
      alert("This lesson is already completed.");
    }
  });
}

function setupQuizPage() {
  const quizForm = document.getElementById("quizForm");
  const quizContainer = document.getElementById("quizContainer");
  const quizResult = document.getElementById("quizResult");

  if (!quizForm || !quizContainer || !quizResult) return;

  quizContainer.innerHTML = "";

  quizQuestions.forEach((q, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-question";

    const legend = document.createElement("legend");
    legend.textContent = `${questionIndex + 1}. ${q.question}`;
    fieldset.appendChild(legend);

    q.options.forEach((option) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = `question-${questionIndex}`;
      input.value = option;

      label.appendChild(input);
      label.append(` ${option}`);
      fieldset.appendChild(label);
    });

    quizContainer.appendChild(fieldset);
  });

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;

    quizQuestions.forEach((q, questionIndex) => {
      const selectedOption = quizForm.querySelector(`input[name=\"question-${questionIndex}\"]:checked`);
      if (selectedOption && selectedOption.value === q.answer) {
        score += 1;
      }
    });

    quizResult.textContent = `Your score: ${score}/${quizQuestions.length}`;
  });
}

// Run all setup functions; each function safely exits if not on that page.
setupCourseButtons();
setupCoursePage();
setupLessonPage();
setupQuizPage();
updateProgressText();
