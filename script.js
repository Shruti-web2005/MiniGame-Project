
const chooseFruit = document.getElementById("chooseFruit");
const showBar = document.getElementById("showBar");
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

const fruits = [ "🍎", "🍌" , "🍊" , "🍇" , "🍉" ,"🥭","🍓","🥝","🍒"];

btn.addEventListener('click', function () {
 
     const userChoice = chooseFruit.value; 
     console.log(userChoice);

     if(userChoice===""){
        msg.textContent="Please pick a fruit";
     }
      

    const randomIndex = Math.floor(fruits.length * Math.random());
    
    const randomFruit =  fruits[randomIndex];
    

    showBar.textContent = randomFruit;

    if(userChoice===randomFruit) {
        msg.textContent="Yay, You Win😜";
    }
    else {
        msg.textContent="You Loose,Try Again😶";
    }


})