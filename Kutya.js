export default class Kutya {
    #obj = {};
    constructor(obj = { kep, nev }, szuloElem) {
        this.#obj = obj;
        this.szuloElem = szuloElem;
        this.megjelenit();
        const buttonElem = document.querySelector(".kartya button")
        buttonElem.addEventListener("click", function(event) {
            console.log(event.target);
        }) 
    }
    megjelenit() {
        this.szuloElem.innerHTML += `<div class="kartya">
        <img src="${this.#obj.kep}">
        <p>${this.#obj.nev}<p>
        <button>gomb1</button>
        </div>`
    }
    getObj() {
        return this.#obj;
    }
}