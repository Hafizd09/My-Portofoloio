// Mengubah warna navbar saat discroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "#084f98";
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,.15)";

    }else{

        header.style.background = "#0A66C2";
        header.style.boxShadow = "none";

    }

});