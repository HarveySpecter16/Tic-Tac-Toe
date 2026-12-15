
const gameBoard = document.querySelector("#gameboard")
const infoDisplay = document.querySelector("#info")
const restartButton = document.querySelector("#restart")

const startCells = [
  "", "", "",
  "", "", "",
  "", "", ""
]

let go = "circle"
let gameOver = false

infoDisplay.textContent = "Circle goes first"

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function createBoard() {
  gameBoard.innerHTML = ""

  startCells.forEach((cell, index) => {
    const cellElement = document.createElement("div")
    cellElement.classList.add("square")
    cellElement.id = index
    cellElement.addEventListener("click", addGo)
    gameBoard.append(cellElement)
  })
}

createBoard()

function addGo(e) {
  if (gameOver || e.target.children.length > 0) {
    return
  }

  const goDisplay = document.createElement("div")
  goDisplay.classList.add(go)
  e.target.append(goDisplay)

  checkScore()

  if (gameOver) {
    return
  }

  go = go === "circle" ? "cross" : "circle"

  infoDisplay.textContent = "It is now " + go + "'s go"
}

function checkScore() {
  const allSquares = document.querySelectorAll(".square")

  winningCombos.forEach(array => {
    const circleWins = array.every(cell =>
      allSquares[cell].firstChild?.classList.contains("circle")
    )

    const crossWins = array.every(cell =>
      allSquares[cell].firstChild?.classList.contains("cross")
    )

    if (circleWins || crossWins) {
      gameOver = true
      infoDisplay.textContent = circleWins
        ? "Circle wins!"
        : "Cross wins!"
    }
  })

  if (!gameOver) {
    const draw = [...allSquares].every(square =>
      square.children.length > 0
    )

    if (draw) {
      gameOver = true
      infoDisplay.textContent = "It's a draw!"
    }
  }
}

restartButton.addEventListener("click", () => {
  go = "circle"
  gameOver = false
  infoDisplay.textContent = "Circle goes first"
  createBoard()
})

