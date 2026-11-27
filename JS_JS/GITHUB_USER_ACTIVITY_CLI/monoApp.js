//taking the argument form CLI
//console.log(process.argv);

let user = process.argv[2];

// edge case 1 - no username
if(!user){
    console.log("Please provide a Github username");
    process.exit(1);
}

//console.log("Github username : " + user);
console.log(`Github Username : ${user}`);

// Requesting GITHUB  API 
export async function getEvents(user){

    //edge case - 4 : connection error
    try{
const res = await fetch(`https://api.github.com/users/${user}/events`);

// edge case 2 - valid username , api error
if (res.status === 404) {
    console.log(`User ${user} not found`);
    process.exit(1);
}

if (res.status === 403) {
    console.log("GitHub API rate limit exceeded or access forbidden");
    process.exit(1);
}

if (res.status >= 500) {
    console.log(`GitHub server error: ${res.status}`);
   process.exit(1);
}

if (!res.ok) {
    console.log(`Unexpected API error: ${res.status}`);
   process.exit(1);
}


const events = await res.json();

// edge case 3 - no events
if(events.length === 0){
    console.log(`No events found for user ${user}`);
    
}
//console.log(events[0].payload.commits.length);

//const eventTypes = events.map(event => event.id + " : " + event.type);
//console.log(eventTypes);

for(const event of events){
    console.log(formatEvents(event));

  
}
}catch(error){
   console.error(`Error fetching events for user ${user}:`, error);

}

}


// for formattting the event types 
function formatEvents(event){

    const date = new Date(event.created_at).toLocaleString();

    switch(event.type){

        case "PushEvent":
            const commitCount = event.payload?.commits?.length ?? 0;
            return `Pushed ${commitCount} commit(s) to ${event.repo?.name ?? "unknown repo"} at ${date}`;

        case "PullRequestEvent":
            return `Pull request ${event.payload?.action ?? "unknown action"} in ${event.repo?.name ?? "unknown repo"} at ${date}`;

        case "IssuesEvent":
            return `Issue ${event.payload?.action ?? "unknown action"} in ${event.repo?.name ?? "unknown repo"} at ${date}`;

        default:
            return `Event ${event.type ?? "unknown event"} in ${event.repo?.name ?? "unknown repo"} at ${date}`;
    }
}

getEvents(user);