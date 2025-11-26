import {fetchMovies} from './api/movieApi.js';
import {readConfig} from './fs/configReader.js';
import {runEventLoopDemo} from './loop/eventLoopDemo.js';

async function main(){
    console.log(" 1. Dashboard Initializing...");

    //run Eventloop Demo
    runEventLoopDemo();

    //start non blocking task
    const moviePromise = fetchMovies();
    const configData = readConfig();

    console.log("2. API request and file read started(non-blocking)");

    //await movie data
    const movies =  await moviePromise;
    console.log("6. Movie Data fetched:", movies)
    
    const config = await configData;
    console.log("7. Config Data read:", config);

    console.log("8. Dashboard Ready");


}

main();