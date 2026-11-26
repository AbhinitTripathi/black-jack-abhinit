window.addEventListener("load", preloadDeck);

let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");

// ---- Build the deck ----
const CARD_FOLDER = "images/cards/"; // change to match your folder
const CARD_EXT = ".webp"; // change if yours are .jpg / .svg

const suits = ["hearts", "diamonds", "clubs", "spades"];
const ranks = [
  "ace",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "jack",
  "queen",
  "king",
];
const scores = [11, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10];

const deck = [];
for (let i = 0; i < suits.length; i++) {
  for (let j = 0; j < ranks.length; j++) {
    deck.push({
      name: ranks[j] + " of " + suits[i],
      score: scores[j],
      path: CARD_FOLDER + ranks[j] + "_of_" + suits[i] + CARD_EXT,
      img: null,
    });
  }
}

function preloadDeck() {
  for (let i = 0; i < deck.length; i++) {
    const img = document.createElement("img");
    img.src = deck[i].path;
    deck[i].img = img;
  }
}

// ---- Game logic ----
function getRandomCard() {
  let card;
  do {
    card = deck[Math.floor(Math.random() * deck.length)];
  } while (cards.includes(card));
  return card;
}

function startGame() {
  isAlive = true;
  hasBlackJack = false;
  cards = [];
  let firstCard = getRandomCard();
  let secondCard = getRandomCard();
  cards = [firstCard, secondCard];
  sum = firstCard.score + secondCard.score;
  renderGame();
}

function renderGame() {
  cardsEl.innerHTML = "";
  for (let i = 0; i < cards.length; i++) {
    const img = cards[i].img || new Image();
    if (!cards[i].img) img.src = cards[i].path;
    img.alt =
      "Image of " + cards[i].name + " gives a score of " + cards[i].score;
    cardsEl.appendChild(img);
  }

  sumEl.textContent = "Sum: " + sum;
  if (sum <= 20) {
    message = "Do you want to draw a new card?";
  } else if (sum === 21) {
    message = "You've got Blackjack!";
    hasBlackJack = true;
  } else {
    message = "You're out of the game!";
    isAlive = false;
  }
  messageEl.textContent = message;
}

function newCard() {
  if (isAlive === true && hasBlackJack === false) {
    let card = getRandomCard();
    sum += card.score;
    cards.push(card);
    renderGame();
  }
}
