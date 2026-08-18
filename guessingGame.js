// Geheimes Wort zum Raten
const secret = 'Passwort';

// Alle Buchstaben werden klein geschrieben für den Vergleich
const secretLower = secret.toLowerCase();

// Array mit den einzelnen Buchstaben des Geheimnisses
const secretChars = secretLower.split('');

// Array zum Speichern des aktuellen Fortschritts
const guessedChars = new Array(secretChars.length).fill('*');

/**
 * Initialisiert das Spiel
 * - Erzeugt die Eingabefelder für die Sternchen
 * - Setzt Event Listener für den Submit Button
 */
function initializeGame() {
  const secretFieldsContainer = document.getElementById('secretFields');
  
  // Erstelle Felder für jeden Buchstaben
  secretChars.forEach((char, index) => {
    const field = document.createElement('div');
    field.className = 'secret-field';
    field.id = `field-${index}`;
    field.textContent = guessedChars[index];
    secretFieldsContainer.appendChild(field);
  });

  // Event Listener für Submit Button
  document.getElementById('submitBtn').addEventListener('click', handleGuess);
  
  // Event Listener für Enter-Taste in der Eingabezeile
  document.getElementById('guessInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
      handleGuess();
    }
  });
}

/**
 * Verarbeitet die Eingabe des Benutzers
 */
function handleGuess() {
  const input = document.getElementById('guessInput');
  const guess = input.value.toLowerCase();
  
  // Eingabe sollte nicht leer sein
  if (guess.length === 0) {
    return;
  }

  // Vergleiche alle Chars des eingegebenen Wortes mit dem Secret-Wort
  const guessChars = guess.split('');
  
  // Prüfe jeden Buchstaben an jeder Position
  for (let i = 0; i < secretChars.length; i++) {
    if (i < guessChars.length && guessChars[i] === secretChars[i]) {
      // Wenn der Buchstabe an dieser Position korrekt ist, zeige ihn an
      guessedChars[i] = secretChars[i];
      document.getElementById(`field-${i}`).textContent = secretChars[i];
    }
  }

  // Eingabefeld leeren
  input.value = '';

  // Prüfe ob das Spiel gewonnen wurde
  checkWin();
}

/**
 * Prüft ob alle Buchstaben richtig geraten wurden
 */
function checkWin() {
  // Prüfe ob alle Felder gefüllt sind (keine Sternchen mehr)
  if (guessedChars.every(char => char !== '*')) {
    showSuccessButton();
  }
}

/**
 * Zeigt den Success Button an und verdeckt das Spiel
 */
function showSuccessButton() {
  const successButton = document.getElementById('successButton');
  successButton.classList.remove('hidden');
}

// Spiel starten wenn die Seite geladen ist
document.addEventListener('DOMContentLoaded', initializeGame);
