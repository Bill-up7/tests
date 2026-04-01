const pages = document.querySelectorAll(".page")
let currentPage = 0

document.querySelector(".click-zone").onclick = () => nextPage()
document.querySelector(".click-zone-left").onclick = () => prevPage()

function nextPage(){

if(currentPage < pages.length){

pages[currentPage].classList.add("flipped")
currentPage++

}

}

function prevPage(){

if(currentPage > 0){

currentPage--
pages[currentPage].classList.remove("flipped")

}

}

/* COVER TYPING */

const words = ["Developer","Designer","Programmer"]
let wordIndex = 0
let charIndex = 0

const typingElement = document.getElementById("typing")

function type(){

if(!typingElement) return

if(charIndex < words[wordIndex].length){

typingElement.textContent += words[wordIndex].charAt(charIndex)
charIndex++
setTimeout(type,100)

}else{

setTimeout(erase,1500)

}

}

function erase(){

if(charIndex > 0){

typingElement.textContent =
words[wordIndex].substring(0,charIndex-1)

charIndex--

setTimeout(erase,50)

}else{

wordIndex++

if(wordIndex >= words.length){
wordIndex = 0
}

setTimeout(type,200)

}

}

/* ABOUT PAGE TYPING */

const aboutWords = [" Future Developer"," FutureDesigner","Python Certified","HTML/CSS Certified","TSA Certified"]

let aboutWord = 0
let aboutChar = 0

const aboutTyping = document.getElementById("aboutTyping")

function typeAbout(){

if(!aboutTyping) return

if(aboutChar < aboutWords[aboutWord].length){

aboutTyping.textContent += aboutWords[aboutWord].charAt(aboutChar)
aboutChar++

setTimeout(typeAbout,100)

}else{

setTimeout(eraseAbout,1500)

}

}

function eraseAbout(){

if(aboutChar > 0){

aboutTyping.textContent =
aboutWords[aboutWord].substring(0,aboutChar-1)

aboutChar--

setTimeout(eraseAbout,50)

}else{

aboutWord++

if(aboutWord >= aboutWords.length){
aboutWord = 0
}

setTimeout(typeAbout,200)

}

}

document.addEventListener("DOMContentLoaded",()=>{

type()
typeAbout()

})