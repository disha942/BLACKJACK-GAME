let cards = []
let sum = 0
let isAlive = false
let hasBlackJack = false

const messageEl = document.getElementById("message")
const cardsEl = document.getElementById("cards")
const sumEl = document.getElementById("sum")

document.getElementById("start-btn").addEventListener("click", startGame)
document.getElementById("newcard-btn").addEventListener("click", newCard)

function getRandomCard() {
    let card = Math.floor(Math.random() * 13) + 1
    if (card > 10) {
        return 10 // J, Q, K
    } else if (card === 1) {
        return 11 // Ace
    } else {
        return card
    }
}

function startGame() {
    isAlive = true
    hasBlackJack = false
    cards = [getRandomCard(), getRandomCard()]
    sum = cards[0] + cards[1]

    renderGame()
}

function renderGame() {
    cardsEl.textContent = "Cards: " + cards.join("  ")
    sumEl.textContent = "Sum: " + sum

    let message = ""

    if (sum < 21) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "🎉 Blackjack! You win!"
        hasBlackJack = true
    } else {
        message = "💥 You're out of the game!"
        isAlive = false
    }

    messageEl.textContent = message
}

function newCard() {
    if (isAlive && !hasBlackJack) {
        let card = getRandomCard()
        cards.push(card)
        sum += card
        renderGame()
    }
}
