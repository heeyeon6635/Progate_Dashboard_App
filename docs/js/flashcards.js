// サーバーからデータを取得する関数を作成してください
async function fetchFlashcards() {
  try {
    const response = await fetch("./data/flashcards.json");
    return response.json();
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function setupFlashcards() {
  const flashcardsList = document.getElementById("flashcards-list");

  async function readFlashcards() {
    const wordList = await fetchFlashcards();
    renderFlashcards(wordList);
  }

  // 動的に要素を追加する
  // 次に、API から取得したデータを元に、暗記カードを動的に生成する処理を解説します。

  async function renderFlashcards(wordList) {
    flashcardsList.innerHTML = "";
    wordList.forEach((word) => {
      const flashcard = `
      <div class="flashcard">
        <div class="flashcard-content">
          <p class="flashcard-title">${word.word}</p>
          <div class="flashcard-icons">
            <button data-toggle="${word.id}" class="flashcard-meaning">
              <span class="ri-eye-line"></span>
            </button>
          </div>
        </div>
        <div data-meaning="${word.id}" class="hidden">
          <p class="flashcard-toggle">${word.meaning}</p>
        </div>
      </div>
      `;
      flashcardsList.innerHTML += flashcard;
    });
  }

  function toggleMeaning(id) {
    const meaningElement = document.querySelector(`[data-meaning="${id}"]`);

    if (meaningElement.classList.contains("hidden")) {
      meaningElement.classList.remove("hidden");
    } else {
      meaningElement.classList.add("hidden");
    }
  }

  flashcardsList.addEventListener("click", (event) => {
    const btn = event.target.closest(".flashcard-meaning");
    if (btn) {
      const id = btn.getAttribute("data-toggle");
      toggleMeaning(id);
    } else {
      return;
    }
  });

  await readFlashcards();
}
