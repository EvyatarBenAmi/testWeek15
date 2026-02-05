const numberWins = 100;
let totalPoints1 = 0;
let totalPoints2 = 0;
let numberPoint1 = 0;
let numberPoint2 = 0;
let numRandom = Math.floor(Math.random() * 2) + 1;
mesNumWins.textContent = `The max score is: ${numberWins}`

function rollTwoDice() {
    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    return { dice1, dice2 }
}

function plater1() {
    player.textContent = "Player Turn: 1"
    buttonRollDice.disabled = false
    buttonRollDice.addEventListener("click", (event) => {
        event.preventDefault()
        const twoDice = rollTwoDice()
        if (twoDice.dice1 === twoDice.dice2) {
            numberPoint1 = 0
            point1.textContent = `point: ${numberPoint1}`
            numRandom = 2;
        } else {
            numberPoint1 += twoDice.dice1 + twoDice.dice2
            point1.textContent = `point: ${numberPoint1}`
            buttonHold.disabled = false
        }
    })
}
function plater2() {
    player.textContent = "Player Turn: 2"
    buttonRollDice.disabled = false
    buttonRollDice.addEventListener("click", (event) => {
        event.preventDefault()
        const twoDice = rollTwoDice()
        if (twoDice.dice1 === twoDice.dice2) {
            numberPoint2 = 0
            point2.textContent = `point: ${numberPoint2}`
            numRandom = 1;
        } else {
            numberPoint2 += twoDice.dice1 + twoDice.dice2
            point2.textContent = `point: ${numberPoint2}`
            buttonHold.disabled = false
        }
    })
}

buttonHold.addEventListener("click", (event) => {
    event.preventDefault()
    if (numRandom === 1) {
        totalPoints1 += numberPoint1
        numberPoint1 = 0
        total1.textContent = `total: ${totalPoints1}`
        point1.textContent = `point: ${numberPoint1}`
        numRandom = 2
        if (totalPoints1 >= 100) {
            messWinner.textContent = "The winner is: PLAYER 1"
            numRandom = false
        }
    } else {
        totalPoints2 += numberPoint2
        numberPoint2 = 0
        total2.textContent = `total: ${totalPoints2}`
        point2.textContent = `point: ${numberPoint2}`
        numRandom = 1
        if (totalPoints2 >= 100) {
            messWinner.textContent = "The winner is: PLAYER 2"
            numRandom = false
        }
    }
})

if (numRandom === 1) {
    plater1()
} else {
    plater2()
}