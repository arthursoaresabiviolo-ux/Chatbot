# React Chatbot

A simple, fun, browser-based chatbot built with React and plain JavaScript. No build step or bundler is required—just open `chatbot.html` in your browser and start chatting.

This project started as a React practice exercise inspired by [SuperSimpleDev](https://youtube.com/@SuperSimpleDev) tutorials and was extended with extra interactive commands, mini-games, and quality-of-life improvements.

## Features

- **Interactive React UI** (`chatbot.html` & `chatbot_style.css`) with user and robot avatars (`user.png`, `robot.png`).
- **Organized welcome message** that automatically displays the `help` menu as the bot's first message.
- **Send with Enter or button click** (`onKeyDown` handler on the chat input).
- **Fuzzy command matching** using case-insensitive bigram similarity (Dice's coefficient), so slight typos and different letter casing still work.
- **Multi-turn mini-games** with internal state (`guess the number` and `tell me a riddle` / `answer the riddle`).
- **Extensible chatbot engine** (`chatbot_script.js`) supporting `Chatbot.addResponses(...)`, `Chatbot.getResponseAsync(...)`, and UMD usage (browser and Node.js).

## Getting Started

1. Clone or download this repository.
2. Open `chatbot.html` in any modern web browser.
   - An internet connection is required on load to fetch React, ReactDOM, and Babel from `unpkg.com`.
3. Type a message (for example, `help` or `tell me a joke`) and press **Enter** or click **Send**.

## Available Commands

All chatbot interactions are in **English**:

| Category | Commands | Description |
| :--- | :--- | :--- |
| **Basic commands** | `hello`, `how are you`, `thank`, `bye`, `what is your name?`, `are you a robot?`, `help`, `what can you do?` | Greetings, small talk, bot identity, and command menu |
| **Date & Time** | `what is the date today?`, `what day is it?`, `what is the time?` | Current date, weekday, and local time (`en-US` format) |
| **Fun & Random** | `tell me a joke`, `knock knock`, `tell me a fun fact`, `give me a compliment`, `roast me`, `motivate me`, `would you rather`, `sing a song`, `tell me a secret`, `meaning of life`, `ping` | Random jokes, facts, compliments, roasts, quotes, songs, secrets, and easter eggs |
| **Games & Luck** | `flip a coin`, `roll a dice`, `lucky number`, `magic 8 ball`, `rock` / `paper` / `scissors` | Coin flip, 6-sided die, lucky number (1–100), Magic 8 Ball, and Rock Paper Scissors |
| **Number guessing game** | `guess the number` → send integers → `stop game` | Guess a secret number between 1 and 100 with high/low hints and attempt counting |
| **Riddles** | `tell me a riddle` → `answer the riddle` | Get a random riddle and reveal its answer on the next message |
| **Text** | `reverse <text>` | Reverse any word or phrase after `reverse ` |

## Project Structure

```text
.
├── chatbot.html        # Main React chatbot application
├── chatbot_script.js   # Chatbot logic, responses, games, and UMD export
├── chatbot_style.css   # Styles for the chat interface
├── robot.png           # Chatbot avatar image
├── user.png            # User avatar image
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## Extending the Chatbot

You can register custom responses programmatically using `Chatbot.addResponses`:

```javascript
Chatbot.addResponses({
  'favorite color': 'Definitely React blue!',
  'random percentage': function () {
    return `${Math.floor(Math.random() * 101)}%`;
  }
});
```

You can also use `chatbot_script.js` directly in Node.js:

```javascript
const Chatbot = require('./chatbot_script.js');
console.log(Chatbot.getResponse('tell me a joke'));
```

## Acknowledgments

- Base chatbot structure and React setup inspired by [SuperSimpleDev](https://youtube.com/@SuperSimpleDev).

## License

This project is licensed under the [MIT License](LICENSE).
