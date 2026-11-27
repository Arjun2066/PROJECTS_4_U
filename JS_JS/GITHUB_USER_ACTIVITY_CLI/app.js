//taking the argument form CLI
//console.log(process.argv);
import { getEvents } from './services/githubAPI.js';
import { formatEvents } from './utils/formatter.js';

let user = process.argv[2];

// edge case 1 - no username
if(!user){
    console.log("Please provide a Github username");
    process.exit(1);
}

//console.log("Github username : " + user);
//console.log(`Github Username : ${user}`);

try{
    const events = await getEvents(user);

    for(const event of events){
        console.log(formatEvents(event));
    }
}catch(error){
    console.error(`Error fetching events for user ${user}:`, error);
}

