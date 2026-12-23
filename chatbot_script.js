// This is a simple chatbot used for SuperSimpleDev
// coding tutorials: https://youtube.com/@SuperSimpleDev

const Chatbot = {
  gameState: {
    secretNumber: null,
    attempts: 0,
    lastRiddle: null,
  },

  pickRandom: function (items) {
    return items[Math.floor(Math.random() * items.length)];
  },

  playRockPaperScissors: function (playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const botChoice = this.pickRandom(choices);

    if (playerChoice === botChoice) {
      return `I chose ${botChoice} too! It's a tie! Wanna play again?`;
    }

    const playerWins =
      (playerChoice === 'rock' && botChoice === 'scissors') ||
      (playerChoice === 'paper' && botChoice === 'rock') ||
      (playerChoice === 'scissors' && botChoice === 'paper');

    if (playerWins) {
      return `I chose ${botChoice}! You win! ${playerChoice} beats ${botChoice}.`;
    }

    return `I chose ${botChoice}! I win! ${botChoice} beats ${playerChoice}.`;
  },

  defaultResponses: {
    'hello hi': `Hello! How can I help you?`,
    'how are you': `I'm doing great! How can I help you?`,
    'bye goodbye': `Goodbye! Come back anytime you want to chat or play!`,
    'what is your name': `I'm Chatbot, your friendly JavaScript robot! Type "help" to see all the fun things I can do.`,
    'are you a robot': `Beep boop! Yes, 100% friendly robot powered by JavaScript (and vibes).`,
    'help': [
      `Hello! here's everything I can do!`,
      ``,
      `Basics commands:`,
      `• hello / how are you / thank / bye`,
      `• what is your name? / are you a robot?`,
      `• help / what can you do?`,
      ``,
      `Date & Time:`,
      `• what is the date today?`,
      `• what day is it? / what is the time?`,
      ``,
      `Fun & Random:`,
      `• tell me a joke / knock knock`,
      `• tell me a fun fact`,
      `• give me a compliment / roast me`,
      `• motivate me / would you rather`,
      `• sing a song / tell me a secret`,
      `• meaning of life / ping`,
      ``,
      `Games & Luck:`,
      `• flip a coin / roll a dice`,
      `• lucky number / magic 8 ball`,
      `• rock / paper / scissors`,
      `• guess the number (stop game to quit)`,
      `• tell me a riddle (answer the riddle)`,
      ``,
      `Text:`,
      `• reverse <text>`,
    ].join('\n'),
    'what can you do': function () {
      return this.defaultResponses['help'];
    },
    'flip a coin': function () {
      const randomNumber = Math.random();
      if (randomNumber < 0.5) {
        return 'Sure! You got heads';
      } else {
        return 'Sure! You got tails';
      }
    },
    'roll a dice': function() {
      const diceResult = Math.floor(Math.random() * 6) + 1;
      return `Sure! You got ${diceResult}`;
    },
    'lucky number': function () {
      const number = Math.floor(Math.random() * 100) + 1;
      return `Your lucky number is ${number}! Use it wisely.`;
    },
    'what is the date today': function () {
      const now = new Date();
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      const month = months[now.getMonth()];
      const day = now.getDate();

      return `Today is ${month} ${day}`;
    },
    'what day is it': function () {
      const days = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday'
      ];
      const today = days[new Date().getDay()];
      return `Today is ${today}!`;
    },
    'what is the time': function () {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });
      return `It's currently ${formattedTime}.`;
    },
    'tell me a joke': function () {
      const jokes = [
        `Why do programmers prefer dark mode? Because light attracts bugs!`,
        `Why did the scarecrow win an award? Because he was outstanding in his field!`,
        `I told my computer I needed a break, and now it won't stop sending me Kit-Kats.`,
        `Why do Java developers wear glasses? Because they don't C#!`,
        `What do you call fake spaghetti? An impasta!`,
        `Why did the function break up with the loop? It needed some space to return.`,
        `How many programmers does it take to change a light bulb? None, that's a hardware problem!`,
      ];
      return this.pickRandom(jokes);
    },
    'tell me a fun fact': function () {
      const facts = [
        `Honey never spoils. Archaeologists found 3,000-year-old honey in Egyptian tombs that was still edible!`,
        `Octopuses have three hearts and blue blood.`,
        `Bananas are berries, but strawberries aren't.`,
        `The first computer bug was an actual moth found stuck in a relay in 1947.`,
        `A day on Venus is longer than a year on Venus.`,
        `Wombat poop is cube-shaped so it doesn't roll away.`,
        `The original name for JavaScript was Mocha!`,
      ];
      return this.pickRandom(facts);
    },
    'give me a compliment': function () {
      const compliments = [
        `You're doing awesome today! Keep up the great energy!`,
        `Your curiosity makes you super fun to talk to.`,
        `If you were a line of code, you'd run without a single error.`,
        `You have great taste in chatbots!`,
        `Honestly, you're brighter than a screen at 100% brightness.`,
      ];
      return this.pickRandom(compliments);
    },
    'motivate me': function () {
      const quotes = [
        `Small progress is still progress. Keep going!`,
        `Every expert was once a beginner who refused to quit.`,
        `Done is better than perfect. Take the next tiny step!`,
        `You've already figured out harder things than this. You got it!`,
        `Errors are just clues pointing you to the right answer.`,
      ];
      return this.pickRandom(quotes);
    },
    'roast me': function () {
      const roasts = [
        `I would roast you, but my circuits are too polite for that. Just kidding—close some browser tabs!`,
        `You look like someone who writes console.log('here') and calls it debugging.`,
        `I've seen faster decisions from a loading spinner.`,
        `Your Wi-Fi has a stronger connection to reality than your sleep schedule.`,
        `You're the reason someone had to invent the "Are you sure?" popup.`,
      ];
      return this.pickRandom(roasts);
    },
    'knock knock': function () {
      const jokes = [
        `Knock knock! Who's there? Lettuce. Lettuce who? Lettuce in, it's cold out here!`,
        `Knock knock! Who's there? Java. Java who? Java nice day!`,
        `Knock knock! Who's there? Boo. Boo who? Don't cry, it's just a joke!`,
        `Knock knock! Who's there? Cow says. Cow says who? No, a cow says moooo!`,
      ];
      return this.pickRandom(jokes);
    },
    'tell me a riddle': function () {
      const riddles = [
        {
          question: `What has keys that can't open locks?`,
          answer: `A keyboard (or a piano)!`,
        },
        {
          question: `What gets wetter the more it dries?`,
          answer: `A towel!`,
        },
        {
          question: `The more you take, the more you leave behind. What am I?`,
          answer: `Footsteps!`,
        },
        {
          question: `What has hands, but can't clap?`,
          answer: `A clock!`,
        },
        {
          question: `What runs around the whole yard without moving?`,
          answer: `A fence!`,
        },
      ];
      const riddle = this.pickRandom(riddles);
      this.gameState.lastRiddle = riddle;
      return `Riddle time: ${riddle.question} (Type "answer the riddle" when you're ready!)`;
    },
    'answer the riddle': function () {
      if (!this.gameState.lastRiddle) {
        return `You haven't asked for a riddle yet! Type "tell me a riddle" first.`;
      }
      const answer = this.gameState.lastRiddle.answer;
      this.gameState.lastRiddle = null;
      return `The answer is: ${answer}`;
    },
    'magic 8 ball': function () {
      const answers = [
        `🎱 It is certain!`,
        `🎱 Outlook good!`,
        `🎱 Definitely yes!`,
        `🎱 Signs point to yes.`,
        `🎱 Ask again later...`,
        `🎱 Better not tell you now.`,
        `🎱 My reply is no.`,
        `🎱 Very doubtful.`,
      ];
      return this.pickRandom(answers);
    },
    'rock': function () {
      return this.playRockPaperScissors('rock');
    },
    'paper': function () {
      return this.playRockPaperScissors('paper');
    },
    'scissors': function () {
      return this.playRockPaperScissors('scissors');
    },
    'guess the number': function () {
      this.gameState.secretNumber = Math.floor(Math.random() * 100) + 1;
      this.gameState.attempts = 0;
      return `I picked a secret number between 1 and 100! Send a number to guess it, or type "stop game" to quit.`;
    },
    'stop game': function () {
      if (this.gameState.secretNumber === null) {
        return `No game is running right now! Type "guess the number" to start one.`;
      }
      const secret = this.gameState.secretNumber;
      this.gameState.secretNumber = null;
      this.gameState.attempts = 0;
      return `Game stopped! My secret number was ${secret}. Play again anytime!`;
    },
    'reverse text': `Type "reverse" followed by any word or phrase, like "reverse hello world"!`,
    'would you rather': function () {
      const questions = [
        `Would you rather fight one horse-sized duck or 100 duck-sized horses?`,
        `Would you rather be able to fly or turn invisible?`,
        `Would you rather have unlimited free pizza or unlimited free coffee?`,
        `Would you rather travel 100 years into the past or 100 years into the future?`,
        `Would you rather only talk in rhymes or only communicate with emojis?`,
      ];
      return this.pickRandom(questions);
    },
    'sing a song': function () {
      const lines = [
        `🎵 Beep boop beep, I'm coding in my sleep, bugs go away while my React runs neat! 🎵`,
        `🎵 99 little bugs in the code, 99 little bugs... take one down, patch it around, 127 little bugs in the code! 🎵`,
        `🎵 Twinkle twinkle little star, how I wonder where my semicolons are! 🎵`,
      ];
      return this.pickRandom(lines);
    },
    'tell me a secret': function () {
      const secrets = [
        `Sometimes I pretend to think really hard before returning a random number.`,
        `I secretly judge people who never close their unused tabs.`,
        `My favorite snack is definitely cookies... browser cookies!`,
        `Don't tell anyone, but I'm actually just a bunch of if-statements in a trench coat.`,
      ];
      return this.pickRandom(secrets);
    },
    'meaning of life': `42! Obviously.`,
    'thank': 'No problem! Let me know if you need help with anything else!',
  },

  additionalResponses: {},

  unsuccessfulResponse: `Sorry, I didn't quite understand that. Type "help" to see all the fun things I can do!`,

  emptyMessageResponse: `Sorry, it looks like your message is empty. Please make sure you send a message and I will give you a response.`,

  addResponses: function (additionalResponses) {
    this.additionalResponses = {
      ...this.additionalResponses,
      ...additionalResponses
    };
  },

  getResponse: function (message) {
    if (!message || !message.trim()) {
      return this.emptyMessageResponse;
    }

    const trimmedMessage = message.trim();
    const lowerMessage = trimmedMessage.toLowerCase();

    // Handle active "guess the number" game input.
    if (this.gameState.secretNumber !== null && /^-?\d+$/.test(trimmedMessage)) {
      const guess = Number(trimmedMessage);
      this.gameState.attempts++;

      if (guess < 1 || guess > 100) {
        return `Please pick a number between 1 and 100! (Attempts: ${this.gameState.attempts})`;
      }
      if (guess < this.gameState.secretNumber) {
        return `Too low! Try a higher number. (Attempts: ${this.gameState.attempts})`;
      }
      if (guess > this.gameState.secretNumber) {
        return `Too high! Try a lower number. (Attempts: ${this.gameState.attempts})`;
      }

      const attempts = this.gameState.attempts;
      this.gameState.secretNumber = null;
      this.gameState.attempts = 0;
      const word = attempts === 1 ? 'try' : 'tries';
      return `You got it! The secret number was ${guess}. It took you ${attempts} ${word}!`;
    }

    // Exact easter egg check so short words like "sing" don't collide with "ping".
    if (lowerMessage === 'ping') {
      return `Pong!`;
    }

    // Handle prefix command: "reverse <text>"
    if (lowerMessage.startsWith('reverse ')) {
      const textToReverse = trimmedMessage.slice(8);
      if (textToReverse.trim()) {
        const reversed = textToReverse.split('').reverse().join('');
        return `Reversed: ${reversed}`;
      }
    }

    // This spread operator (...) combines the 2 objects.
    const responses = {
      ...this.defaultResponses,
      ...this.additionalResponses,
    };

    const {
      ratings,
      bestMatchIndex,
    } = this.stringSimilarity(trimmedMessage, Object.keys(responses));

    const bestResponseRating = ratings[bestMatchIndex].rating;
    if (bestResponseRating <= 0.3) {
      return this.unsuccessfulResponse;
    }

    const bestResponseKey = ratings[bestMatchIndex].target;
    const response = responses[bestResponseKey];

    if (typeof response === 'function') {
      return response.call(this, trimmedMessage);
    } else {
      return response;
    }
  },

  getResponseAsync: function (message) {
    return new Promise((resolve) => {
      // Pretend it takes some time for the chatbot to response.
      setTimeout(() => {
        resolve(this.getResponse(message));
      }, 1000);
    });
  },

  compareTwoStrings: function (first, second) {
    first = first.toLowerCase().replace(/\s+/g, '')
    second = second.toLowerCase().replace(/\s+/g, '')

    if (first === second) return 1;
    if (first.length < 2 || second.length < 2) return 0;

    let firstBigrams = new Map();
    for (let i = 0; i < first.length - 1; i++) {
      const bigram = first.substring(i, i + 2);
      const count = firstBigrams.has(bigram)
        ? firstBigrams.get(bigram) + 1
        : 1;

      firstBigrams.set(bigram, count);
    };

    let intersectionSize = 0;
    for (let i = 0; i < second.length - 1; i++) {
      const bigram = second.substring(i, i + 2);
      const count = firstBigrams.has(bigram)
        ? firstBigrams.get(bigram)
        : 0;

      if (count > 0) {
        firstBigrams.set(bigram, count - 1);
        intersectionSize++;
      }
    }

    return (2.0 * intersectionSize) / (first.length + second.length - 2);
  },

  stringSimilarity: function (mainString, targetStrings) {
    const ratings = [];
    let bestMatchIndex = 0;

    for (let i = 0; i < targetStrings.length; i++) {
      const currentTargetString = targetStrings[i];
      const currentRating = this.compareTwoStrings(mainString, currentTargetString)
      ratings.push({target: currentTargetString, rating: currentRating})
      if (currentRating > ratings[bestMatchIndex].rating) {
        bestMatchIndex = i
      }
    }

    const bestMatch = ratings[bestMatchIndex]

    return { ratings: ratings, bestMatch: bestMatch, bestMatchIndex: bestMatchIndex };
  },
};

// Define the randomUUID() function if it doesn't exist.
function uuidPolyfill() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (char) {
    const randomNumber = Math.random() * 16 | 0;
    const result = char === 'x' ? randomNumber : (randomNumber & 0x3 | 0x8);
    return result.toString(16);
  });
}

// This code allows Chatbot to be used in both the browser and
// in NodeJS. This is called UMD (Universal Module Definition).
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    // AMD
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    // Node/CommonJS
    module.exports = factory();
  } else {
    // Create a fallback if window.crypto is undefined.
    if (typeof root.crypto === 'undefined') {
      try {
        root.crypto = {};
      } catch (e) {}
    }

    // Create a fallback crypto.randomUUID() function.
    if (root.crypto && typeof root.crypto.randomUUID !== 'function') {
      try {
        root.crypto.randomUUID = uuidPolyfill;
      } catch (e) {}
    }

    // Browser global
    root.Chatbot = factory();
    root.chatbot = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return Chatbot;
}));