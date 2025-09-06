const createElements = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
   return (htmlElements.join(" "));    
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status)=>{
  if(status === true){
    document.getElementById("spinner").classList.remove("hidden")
    document.getElementById("word_container").classList.add("hidden")
  }
  else{
    document.getElementById("word_container").classList.remove("hidden")
    document.getElementById("spinner").classList.add("hidden")
  }
}

// 1.1 create a function loadLessons, then fetch the url promise to response, promise to json, get data and display it by displayLesson function
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson_btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};

// 2.2 create a function loadWord, then fetch the url promise to response, promise to json, get data and display it by displayWord function
const loadLevelWord = (id) => {
  manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then((resp) => resp.json())
    .then((data) => {
      removeActive(); // remove all active class
      const clickBtn = document.getElementById(`lesson_btn-${id}`);
      clickBtn.classList.add("active"); // add active class

      displayLevelWord(data.data);
    });
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (word) => {
  console.log(word);
  const detailsWords = document.getElementById("details_container");
  detailsWords.innerHTML = `
          <div class="space-y-5">
            <h2 class="text-2xl font-bold">
              ${word.word}(<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})
            </h2>
            <div class="space-y-1">
              <h2 class="font-medium">Meaning</h2>
              <h3 class="text-2xl font-semibold">${word.meaning}</h3>
            </div>
            <div class="space-y-1">
              <h3 class="font-medium">Example</h3>
              <p class="text-xl font-semibold">${word.sentence}</p>
            </div>
            <div class="">
            <h4 class="mb-1 font-medium">সমার্থক শব্দ গুলো</h4>
             <div class+"">${createElements(word.synonyms)}</div>
            </div>
          </div>
  `;
  document.getElementById("my_modal").showModal();
};

// // 1.2 create displayWord function by words hold wordContainer by id name and empty word_container
const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word_container");
  wordContainer.innerHTML = "";

  if (words.length === 0) {
    wordContainer.innerHTML = `
     <div class="text-center col-span-full font_bangla">
     <img src="./assets/alert-error.png" class="mx-auto"/>
          <h3 class="text-[#79716B] text-xl font-medium">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
          <h2 class="text-5xl font-bold mt-5 text-[#292524]">নেক্সট Lesson এ যান</h2>
         </div>
    `;
    manageSpinner(false)
    return;
  }

  words.forEach((word) => {
    const cart = document.createElement("div");
    cart.innerHTML = `
       <div class="bg-white rounded-xl shadow-sm text-center py-8 px-5">
          <h2 class="text-2xl font-semibold">${
            word.word ? word.word : "শব্দ পাওয়া যায়নি "
          }</h2>
          <p class="font-medium">Meaning /Pronounciation</p>
          <h3 class="font-semibold text-2xl mt-5 text-gray-700 font_bangla">${
            word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি "
          } / ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি"
    }</h3>
          <div class="flex justify-between items-center mt-8">
          <button onclick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF]/10 hover:bg-primary hover:text-white"><i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF]/10 hover:bg-primary hover:text-white"><i class="fa-solid fa-volume-high"></i></button>
         </div>
         </div>
  `;
    wordContainer.append(cart);
  });
  manageSpinner(false)
};
// 1.2 create displayLesson function of lessons hold levelContainer by id name and empty level_container
const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level_container");
  levelContainer.innerHTML = "";

  // 1.3 get all lesson by for loop ,create a div by btnDiv ,
  for (let lesson of lessons) {
    const btnDiv = document.createElement("div");

    // 1.4 create a design of button by dynamically
    // 2.1 create a onclick btn by levelWord by dynamic all lesson.level_no
    btnDiv.innerHTML = `
         <button id= "lesson_btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson_btn"><i class="fa-solid fa-book-open"></i>
         Lesson - ${lesson.level_no}
         </button>
    `;

    // 1.5 now append the btnDiv by levelContainer
    levelContainer.append(btnDiv);
  }
};

loadLessons();

document.getElementById("btn_search").addEventListener('click', () => {
  removeActive();
  const input = document.getElementById("input_search");
  const inputSearch = input.value.trim().toLowerCase();

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then((res) => res.json())
  .then((data) => {
    const allWord = data.data; 
    const filterWords = allWord.filter( (word) => word.word.toLowerCase().includes(inputSearch));
    displayLevelWord(filterWords)
  })
  
  
})
