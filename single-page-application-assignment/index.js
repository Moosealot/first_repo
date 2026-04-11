const form = document.getElementById("dictionary-form");
const wordInput = document.getElementById("word-input");
const result = document.getElementById("result");
const errorMessage = document.getElementById("error-message");

const wordTitle = document.getElementById("word-title");
const pronunciation = document.getElementById("pronunciation");
const partOfSpeech = document.getElementById("part-of-speech");
const definition = document.getElementById("definition");
const example = document.getElementById("example");
const synonyms = document.getElementById("synonyms");

const saveBtn = document.getElementById("save-btn");
const savedWordsList = document.getElementById("saved-words");
const themeBtn = document.getElementById("theme-btn");

let currentWord = "";

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const word = wordInput.value.trim();

    if (word === "") {
        showError("Please enter a word.");
        return;
    }

    hideError();
    result.classList.add("hidden");

    try {
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();

        const entry = data[0];
        const meaning = entry.meanings[0];
        const def = meaning.definitions[0];

        currentWord = entry.word;

        wordTitle.textContent = entry.word;
        pronunciation.textContent = entry.phonetic || "N/A";
        partOfSpeech.textContent = meaning.partOfSpeech || "N/A";
        definition.textContent = def.definition || "N/A";
        example.textContent = def.example || "No example available";

        if (def.synonyms && def.synonyms.length > 0) {
            synonyms.textContent = def.synonyms.join(", ");
        } else {
            synonyms.textContent = "No synonyms";
        }

        result.classList.remove("hidden");

    } catch (error) {
        showError("Word not found. Try another one.");
    }
});


saveBtn.addEventListener("click", () => {
    if (!currentWord) return;

    const li = document.createElement("li");
    li.textContent = currentWord;

    savedWordsList.appendChild(li);
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
}

function hideError() {
    errorMessage.classList.add("hidden");
}