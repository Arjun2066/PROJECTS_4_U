// for formattting the event types 
export function formatEvents(event){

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
