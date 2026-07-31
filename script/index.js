/**
 * Project: English Janala
 * Task: Vocabulary Loading, Search, and Pronunciation
 * Note: Your original logic is kept intact to ensure API functionality.
 */

const createElements = (arr) => {
  // convert array items into html span elements
  const htmlElements = arr.map((el) => `<span class="btn btn-sm btn-outline btn-info">${el}</span>`);
  return htmlElements.join(" ");
};

function pronounceWord(word) {
  // create speech for word pronunciation
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US"; // Standard English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  // show or hide loading spinner based on status
  const spinner = document.getElementById("spinner");
  const wordContainer = document.getElementById("word-container");
  
  if (status === true) {
    spinner.classList.remove("hidden");
    wordContainer.classList.add("hidden");
  } else {
    wordContainer.classList.remove("hidden");
    spinner.classList.add("hidden");
  }
};

const loadLessons = () => {
  // fetch all lessons from API
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data))
    .catch(err => console.error("Error loading lessons:", err));
};

const removeActive = () => {
  // remove active class from all lesson buttons
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => {
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-outline");
  });
};
