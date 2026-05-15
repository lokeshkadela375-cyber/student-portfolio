function openTab(tabName){

    // Sab tab-content hide karo

    let tabContents = document.getElementsByClassName("tab-content");

    for(let i = 0; i < tabContents.length; i++){

        tabContents[i].classList.remove("active");

    }



    // Sab buttons se active remove karo

    let tabButtons = document.getElementsByClassName("tab-btn");

    for(let i = 0; i < tabButtons.length; i++){

        tabButtons[i].classList.remove("active");

    }



    // Selected tab show karo

    document.getElementById(tabName).classList.add("active");



    // Active button highlight karo

    event.currentTarget.classList.add("active");

}
const text = "Integrated MSc Physics Student";

let index = 0;

function typeEffect(){

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);

    }

}

window.onload = typeEffect;