import Kutya from "./Kutya.js";
/*jelenítsd meg a kutyáát az oldalon*/
const kutya = {
    kep: "forras/OIP.webp",
    nev: "Morzsi"
}
const bodri = {
    kep:"forras/OIP2.webp",
    nev:"Bodri"
}


const szuloElem = document.querySelector(".tarolo");

const dog = new Kutya(kutya, szuloElem)
const dog2 = new Kutya(bodri, szuloElem)
console.log(dog.getObj())