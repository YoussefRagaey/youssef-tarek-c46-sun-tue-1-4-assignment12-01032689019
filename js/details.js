export class gamedetails {
  constructor() {}
  async getgameid(gameid) {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameid}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "1340a37a87msha67ae2e78909d4fp1d8896jsn1fcce044d158",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    try {
      const response = await fetch(url, options);
      const result = await response.json();
      return result;
    } catch (error) {
      console.error(error);
    }
  }
}


