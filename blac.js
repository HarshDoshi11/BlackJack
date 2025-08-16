

let player = {
    name: "Harsh",
    chips: 200
}
let cards=[]; 
let sum=0;
let message ="";
let isAlive=false;
let hasBlackJack=false;
let messageEl=document.getElementById("message-el");   

let sumEl=document.querySelector(".sum-el");
let cardsEl=document.querySelector(".cards-el");
let playerEl=document.getElementById("player-el");
let dealerCardsEl=document.querySelector(".dealer-cards-el");
let dealerSumEl=document.querySelector(".dealer-sum-el");

playerEl.textContent = player.name + ": $" + player.chips;

function randomnumber() {
    let random = Math.floor(Math.random() * 13) + 1;
    if(random===1)
    {
        return 11; 
    }
    else if (random===11 || random===12 || random===13)
    {
        return 10;
    }
    
    return random;
}

function startGame() {
     isAlive=true;


   
    let first=randomnumber();
let second= randomnumber();
 cards=[first,second];
sum=first+second;
    rendergame()
}

function rendergame() {
    sumEl.textContent = "Sum: " + sum; 
    cardsEl.textContent = "Cards: "; 
    
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " ";
    }

    if (sum <= 20) {   
        message = "Do you want to draw a new card?";
    } 
    else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!";
        hasBlackJack = true;
        endround();   
    } 
    else {
        message = "You're out of the game!";
        isAlive = false;
        endround();   
    }

    messageEl.textContent = message;
}

function newcard()
{
    
    
       
   if (isAlive === true && hasBlackJack === false) {
    let newc=randomnumber();
    sum=newc+sum;
    cards.push(newc);
    sumEl.textContent="Sum: " + sum;
    console.log("Drawing a new card from the deck!");
    rendergame();
}
}
function startgame()
{
    rendergame()
}   
function endround()
{
    if(hasBlackJack===true)
    {
        player.chips += 50; 
    }
    else if (isAlive === false) {
        player.chips -= 20; 
    }
    playerEl.textContent = player.name + ": $" + player.chips; 
}   
function stand() {
if(isAlive && !hasBlackJack) {
   dealerturn();
} }

function dealerturn() {
    let dealerCards = [];
    let dealerSum = 0;

    while (dealerSum < 17 && isAlive && !hasBlackJack) {
        let newc = randomnumber();
        dealerCards.push(newc);
        dealerSum += newc;
    }


    if (dealerSum > 21 || sum > dealerSum) {
        message = "You win!";
        player.chips += 50;
    } 
    else if (dealerSum === 21) {
        message = "Dealer got Blackjack! You lose.";
        player.chips -= 20;
    } 
    else if (dealerSum === sum) {
        message = "It's a tie!";
    } 
    else {
        message = "Dealer wins!";
        player.chips -= 20;
    }


    if (player.chips < 100) {
        playerEl.classList.add("low-balance");
    } else {
        playerEl.classList.remove("low-balance");
    }

    messageEl.textContent = message;
    dealerCardsEl.textContent = "Dealer's Cards: " + dealerCards.join(", ");
    dealerSumEl.textContent = "Dealer's Sum: " + dealerSum;
    playerEl.textContent = player.name + ": $" + player.chips;
}
