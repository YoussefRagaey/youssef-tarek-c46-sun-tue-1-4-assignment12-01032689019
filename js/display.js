import { games } from "./getgame.js";
import { gamedetails } from "./details.js";
export let idsarr
export class display {
    constructor() {}
    async displaycards(type) {
        let game = new games();
        let finald = await game.getgame(`${type}`);
        let gameid = [];
        let cartona = ``;
    finald.forEach((element) => {
      cartona += `                    <div class="col-md-3 game-card" data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <div class="card bg-transparent border-black w-100 h-100 ">
                            <figure class="p-2">
                                <img src="${element.thumbnail}" class="card-img-top w-100" alt="${element.title}">
                            </figure>
                            <div class="card-body w-100">
                                <div class="d-flex justify-content-between align-items-center text-white">
                                    <h5 class="card-title">${element.title}</h5>
                                    <p class="btn btn-primary fs-6 p-1 price">Free</p>
                                </div>
                                <p class="card-text text-center fs-6">${element.short_description}</p>
                                <hr>
                                <div
                                    class="cardfooter pt-2 text-white d-flex justify-content-between align-items-center border-top border-black">
                                    <p class="rounded-2 fs-6 p-1">${element.genre}</p>
                                    <span class='game_id d-none'>${element.id}</span>
                                    <p class="rounded-2 fs-6 p-1">${element.platform}</p>
                                </div>
                            </div>
                        </div>
                    </div>
`;
      gameid.push(element.id);
    });
    idsarr=gameid
    return cartona;
  }

  async displaymodal(type) {
    let gamedetail = new gamedetails();
    let final = await gamedetail.getgameid(`${type}`);
    let cartona1 = `                <div class="container">
                    <div class="modal-header border-bottom-0">
                        <h1 class="modal-title fs-5" id="exampleModalLabel">Details Game</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body ">
                        <div class="row">
                            <div class="col-md-4">
                                <div class="inner">
                                    <img class="w-100" src="${final.thumbnail}" alt="${final.title}">
                                </div>
                            </div>
                            <div class="col-md-8">
                                <h5>Title: ${final.title}</h5>
                                <p>Category:<span class="rounded-2 fs-6 p-1 bg-info text-black">${final.genre}</span></p>
                                <p>Platform:<span class="rounded-2 fs-6 p-1 bg-info text-black">${final.platform}</span></p>
                                <p>Status:<span class="rounded-2 fs-6 p-1 bg-info text-black">${final.status}</span></p>
                                <p class='gamedesc'>${final.description}</p>
                                <button  class="btn btn-outline-warning text-white"><a class="text-decoration-none text-white" href='${final.game_url}' target="blank">Show Game</a></button>
                            </div>
                        </div>
                    </div>
                </div>
`;
    return cartona1;
  }
}
