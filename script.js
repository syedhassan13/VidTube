let menuIcon = document.querySelector(".menu-icon");
let sideBar = document.querySelector(".sidebar");
let container = document.querySelector(".container")

menuIcon.addEventListener("click",()=>{
    sideBar.classList.toggle("small-sidebar");
    container.classList.toggle("large-container");
})