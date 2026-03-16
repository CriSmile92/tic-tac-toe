let step = ""

let spanWho = document.getElementById('spanWho')
let winner = ""

const who = () => {
    if (step === 'krest') {
        step = 'zero'
        spanWho.textContent = 'Нолики'
    } else {
        step = 'krest'
        spanWho.textContent = 'Крестики'
    }
}
who()

const blockItem = document.querySelectorAll('.blockItem')
let counter = 0
blockItem.forEach((item) => {
    item.addEventListener('click', () => {
        if(!item.classList.contains('zero') && !item.classList.contains('krest') ) {
            item.classList.add(step)
            if (step === 'krest') {
                item.textContent = 'X'
            }
            if (step === 'zero') {
                item.textContent = '0'
            } 
        }
        else {
                return
            }
        counter++
        who()
        krestWin()
        zeroWin()
        noWin()
    })
})


let win = 
[
    [0,1,2],
    [0,4,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
]


const krestWin = () => {
    for(const element of win) {
        if(
        blockItem[element[0]].classList.contains('krest')&&
        blockItem[element[1]].classList.contains('krest')&&
        blockItem[element[2]].classList.contains('krest')
        ) {
            blockItem[element[0]].classList.add('winColor')
            blockItem[element[1]].classList.add('winColor')
            blockItem[element[2]].classList.add('winColor')
            winner = 'Крестики'
            endGame(winner)
            return 1
        }
    }
}

const zeroWin = () => {
    for(const element of win) {
        if(
        blockItem[element[0]].classList.contains('zero') &&
        blockItem[element[1]].classList.contains('zero')&&
        blockItem[element[2]].classList.contains('zero')
        ) {
            blockItem[element[0]].classList.add('winColor')
            blockItem[element[1]].classList.add('winColor')
            blockItem[element[2]].classList.add('winColor')
            winner = 'Нолики'
            endGame(winner)
            return 1
        }
    }
}

const noWin = () => {
    if (!krestWin() && !zeroWin() && (counter >= 9)) {
        winner = 'Ничья'
        endGame(winner)
    }
}

const blockArea = document.getElementById('blockArea')
const blockWinner = document.getElementById('blockWinner')
const spanWinner = document.getElementById('spanWinner')
const btnNewGame = document.getElementById('btnNewGame')

const endGame = (winner) => {
    blockArea.style.pointerEvents = 'none'
    blockWinner.style.display = 'flex'
    spanWinner.textContent = winner
}

btnNewGame.addEventListener('click', () => {
    document.location.reload()
})