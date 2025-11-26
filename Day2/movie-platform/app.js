import { authenticate } from "./auth/auth"; 
import { getCatalog } from "./catalog/movies";
import { getWatchlist, addToWatchlist } from "./watchlist/watchlist";
import { getRecommendations } from "./recommendations/recommend";
import { log } from "./utils/logger";

async function main() {
    log("App initializing...");

    const user = authenticate("user123");
    log(`User authenticated: ${user.isAuthenticated}`);

    const catalog = getCatalog();
    log(`Catalog loaded with ${catalog.length} movies.`);

    let watchlist = getWatchlist();
    log(`Current watchlist: ${watchlist.join(", ")}`);

    //Dynimically import recomdations when needed 
    const userAction = "clickedRecommended"; // Simulated user action

    if (userAction === "clickedRecommended") {
        const { getRecommendations } = await import("./recommendations/recommend.js");
        const recommendations = getRecommendations(watchlist);
        log(`Recommended movies: ${recommendations.join(", ")}`);
    }   

    const newMovie = "Dune";
    const addMessage = addToWatchlist(newMovie);
    log(addMessage);

    watchlist = getWatchlist();
    const recommendations = getRecommendations(watchlist);
    log(`Recommended movies: ${recommendations.join(", ")}`);

    log("App finished execution.");
}

main();