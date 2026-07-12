# Number Guessing Game

A simple browser-based number guessing game built with vanilla JavaScript, HTML, and CSS. The computer picks a random number between 1 and 100, and the player has 10 attempts to guess it.

## How to Play

1. Open `index.html` in your browser.
2. The computer selects a random number between **1 and 100**.
3. Enter your guess in the text field and click **SUBMIT** (or press **Enter**).
4. You'll be told if your guess is **too high**, **too low**, or **correct**.
5. You have **10 guesses** per round.
6. When you guess correctly, your **Correct Guesses** counter increases and a new round starts automatically.
7. Click **RESET** to reset the score and start a fresh game.

## Features

- Random number generation (1–100)
- 10-guess limit per round
- Visual feedback via alerts (too high / too low / correct)
- Running tally of correct guesses
- Keyboard support (Enter to submit)
- Reset button to clear scores and start over

## Technologies Used

- **HTML5** – page structure
- **CSS3** – styling (external `style.css`)
- **JavaScript (ES6)** – game logic and DOM manipulation
- **Font Awesome 6** – icon library (loaded via CDN)

## File Structure

```
number_guessing_game_js/
├── index.html      # Main game page
├── style.css       # Stylesheet
├── script.js       # Game logic
├── README.md       # This file
└── LICENSE         # MIT License
```

## How to Run

Simply open `index.html` in any modern web browser. No build tools, servers, or dependencies are required.

```bash
# Clone the repository (if using Git)
git clone <repository-url>

# Open the game
open index.html
```

## License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.
