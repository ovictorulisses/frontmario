window.onload = function(){
    const intro = document.getElementById("inicio");
    setTimeout(()=>{
        intro.classList.add("efeito-out");
        setTimeout(()=>{
            intro.style.display="none";
            content.classList.add("efeito-in");
        },1000)
    },3000)
}

// MENU HAMBURGUER

document.addEventListener("DOMContentLoaded",()=>{
    const menuIcone = document.getElementById("menu-icone");

    const navLista  = document.querySelector("nav ul");
    if(menuIcone && navLista){
        menuIcone.onclick=()=>{
                navMenu.classList.toggle("active");
                menuIcone.classList.toggle("open");
        }
    }
});