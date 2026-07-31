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

const loadLevelWord = (id) => {
  // start loading spinner
  manageSpinner(true);

  // create API url using id
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  // fetch words for selected lesson
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); // remove all active class

      // highlight clicked button
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      if(clickBtn){
        clickBtn.classList.remove("btn-outline");
        clickBtn.classList.add("btn-primary");
      }

      displayLevelWord(data.data);
    });
};

const loadWordDetail = async (id) => {
  // fetch single word details
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (word) => {
  // show word details inside modal
  const detailsBox = document.getElementById("details-container");

  detailsBox.innerHTML = `
    <div class="space-y-3">
        <h2 class="text-2xl font-bold text-sky-600">
            ${word.word} 
            <span class="text-sm font-normal text-gray-500 block md:inline">
                (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})
            </span>
        </h2>
        <div class="divider"></div>
        <div>
            <h2 class="font-bold text-lg">Meaning</h2>
            <p class="text-gray-700">${word.meaning}</p>
        </div>
        <div>
            <h2 class="font-bold text-lg">Example</h2>
            <p class="italic text-gray-600 bg-gray-50 p-2 rounded">"${word.sentence}"</p>
        </div>
        <div>
            <h2 class="font-bold text-lg mb-2">Synonyms</h2>
            <div class="flex flex-wrap gap-2">${createElements(word.synonyms)}</div>
        </div>
    </div>
    
