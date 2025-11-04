import { categories as initialCategories } from '../data/words.js';

const STORAGE_KEY = 'mimica-words';

function getStoredWords() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
}

function saveWords(words) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

export function getCategories() {
    const storedWords = getStoredWords();
    const allCategories = JSON.parse(JSON.stringify(initialCategories)); // Deep copy

    for (const category in storedWords) {
        if (allCategories[category]) {
            allCategories[category] = [...new Set([...allCategories[category], ...storedWords[category]])];
        } else {
            allCategories[category] = storedWords[category];
        }
    }
    return allCategories;
}

export function addWord(word) {
    const sanitizedWord = word.trim();
    if (sanitizedWord.length === 0 || sanitizedWord.length > 100) {
        return { success: false, message: 'La palabra no puede estar vacía o tener más de 100 caracteres.' };
    }

    const allCategories = getCategories();
    const lowerCaseWord = sanitizedWord.toLowerCase();

    for (const cat in allCategories) {
        if (allCategories[cat].some(w => w.toLowerCase() === lowerCaseWord)) {
            return { success: false, message: `La palabra ya existe en la categoría "${cat}".` };
        }
    }

    const storedWords = getStoredWords();
    const userCategory = 'Usuario';
    if (!storedWords[userCategory]) {
        storedWords[userCategory] = [];
    }

    storedWords[userCategory].push(sanitizedWord);
    saveWords(storedWords);
    return { success: true };
}

export function resetAddedWords() {
    localStorage.removeItem(STORAGE_KEY);
}

export function exportWords() {
    const storedWords = getStoredWords();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(storedWords));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "mimica_words.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

export function importWords(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedWords = JSON.parse(event.target.result);
                const storedWords = getStoredWords();

                for (const category in importedWords) {
                    if (!storedWords[category]) {
                        storedWords[category] = [];
                    }
                    const newWords = importedWords[category].filter(word =>
                        !storedWords[category].includes(word) &&
                        !initialCategories[category]?.includes(word)
                    );
                    storedWords[category].push(...newWords);
                }
                saveWords(storedWords);
                resolve({ success: true });
            } catch (error) {
                reject({ success: false, message: 'Archivo JSON inválido.' });
            }
        };
        reader.onerror = () => reject({ success: false, message: 'No se pudo leer el archivo.' });
        reader.readAsText(file);
    });
}

export function getAddedWords() {
    return getStoredWords();
}

export function deleteWord(category, word) {
    const storedWords = getStoredWords();
    if (storedWords[category]) {
        const index = storedWords[category].indexOf(word);
        if (index > -1) {
            storedWords[category].splice(index, 1);
            if (storedWords[category].length === 0) {
                delete storedWords[category];
            }
            saveWords(storedWords);
            return { success: true };
        }
    }
    return { success: false, message: 'La palabra no se encontró en las palabras añadidas.' };
}

export function updateWord(category, oldWord, newWord) {
    const sanitizedNewWord = newWord.trim();
    if (sanitizedNewWord.length === 0 || sanitizedNewWord.length > 100) {
        return { success: false, message: 'La nueva palabra no es válida.' };
    }

    // Check for duplicates before updating
    const allCategories = getCategories();
    const lowerCaseNewWord = sanitizedNewWord.toLowerCase();
    if (oldWord.toLowerCase() !== lowerCaseNewWord) {
        for (const cat in allCategories) {
            if (allCategories[cat].some(w => w.toLowerCase() === lowerCaseNewWord)) {
                return { success: false, message: `La palabra "${sanitizedNewWord}" ya existe.` };
            }
        }
    }

    const storedWords = getStoredWords();
    if (storedWords[category]) {
        const index = storedWords[category].indexOf(oldWord);
        if (index > -1) {
            storedWords[category][index] = sanitizedNewWord;
            saveWords(storedWords);
            return { success: true };
        }
    }
    return { success: false, message: 'La palabra original no se encontró.' };
}
