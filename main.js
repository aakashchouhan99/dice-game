let button = document.querySelector('button')
let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')
let diceOne = document.querySelector('#diceOne')
let diceTwo = document.querySelector('#diceTwo')

let icons = ['fa-solid fa-dice-one','fa-solid fa-dice-one','fa-solid fa-dice-two','fa-solid fa-dice-three','fa-solid fa-dice-four','fa-solid fa-dice-five','fa-solid fa-dice-six']

const animateDices = () => {
    diceOne.style.transform = "rotate(300deg)"
    diceTwo.style.transform = "rotate(300deg)"

    setTimeout(() => {
    diceOne.style.transform = "rotate(0deg)"
    diceTwo.style.transform = "rotate(0deg)"
    },200)
}


const rollDice = () => {

let randomNumber = (Math.random() * 5 + 1).toFixed(0)
return parseInt(randomNumber)

}

const playGame = () => {

    h2.innerText = ""
    animateDices()

    let diceOneResult = rollDice()
    let diceTwoResult = rollDice()
    let result = diceOneResult + diceTwoResult

    diceOne.className = icons[diceOneResult]
    diceTwo.className = icons[diceTwoResult] 
    
    if(result === 2 || result === 7 || result === 11){
        h1.innerText = "Result :" + result
        button.innerText = "play again"
        h2.style.color = "green"
        h2.innerText = "🏅your Are Winner"  
    } else if (result === 5 || result === 10 || result === 12){
        h1.innerText = "Result :" + result
        button.innerText = "play again"
        h2.style.color = "red"
        h2.innerText = "😔your Are Looser" 
    }else{
        h1.innerText = "Result :" + result
        button.innerText = "one more chance"
    }

}

button.addEventListener("click", playGame)