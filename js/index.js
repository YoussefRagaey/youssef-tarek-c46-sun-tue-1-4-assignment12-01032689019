import { games } from "./getgame.js";
import { gamedetails } from "./details.js";
import { display,idsarr } from "./display.js";
let modal = document.querySelector(".modal-content");
let disp = new display();
let categoery = document.querySelectorAll("nav ul li button");

let loader = document.getElementById("loader");

setTimeout(() => {
  let cards = document.querySelectorAll(".col-md-3");  
  cards.forEach((card, index) => {
    card.addEventListener("click", async () => {
      let ids=idsarr
      loader.classList.remove("d-none");
      let finaldetail = await disp.displaymodal(`${idsarr[index]}`);
      modal.innerHTML = finaldetail;
      console.log(idsarr[index]);
      loader.classList.add("d-none");
    });
  });
}, 500);

categoery.forEach((element1) => {
  element1.addEventListener("click", async () => {
    let tab = document.querySelectorAll(".tab-content .container .row");
    tab.forEach(async (element2) => {
      element2.innerHTML = await disp.displaycards(`${element1.innerHTML}`);
    });
  });
});

let firstscr = document.querySelector(".start-scr");


window.addEventListener("load", async function () {
  loader.classList.add("d-none");
  (async  function () {
  firstscr.innerHTML = await disp.displaycards("mmorpg");
})();

});
