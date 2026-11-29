import {readFile} from "node:fs/promises";
//console.log(process.argv);

let filePath = process.argv[2];

//no file path
if(!filePath){
    console.log("Please provide a file path");
    process.exit(1);
}

console.log(`reading log file... ${filePath} `);

// reading log and printing the content of the file
async function readLogFile(filePath){

    try{
const data = await readFile(filePath, "utf-8");

if(!data.trim()){
    console.log(`File ${filePath} is empty`);
    process.exit(1);
}

const lines  = data.split(/\r?\n/).filter(line => line.trim() !== ''); // Filter out empty lines

for(const line of lines){
   // console.log(parseLog(line));
}

// log for converted data
const logs = [];

for(const line of lines){
    logs.push(parseLog(line));
}

const errorLogs = logs.filter(log => log.level === "ERROR");
const infoLogs = logs.filter(log => log.level === "INFO");
const warnLogs = logs.filter(log => log.level === "WARN");

console.log(`Total logs: ${logs.length}`);
console.log(`Total error logs: ${errorLogs.length}`);
console.log(`Total info logs: ${infoLogs.length}`);
console.log(`Total warning logs: ${warnLogs.length}`);

const statusCodeCounts = logs.reduce((acc, log) => {
    if(log.statusCode !== null){
        acc[log.statusCode] = (acc[log.statusCode] || 0) + 1;
    }

    return acc;

    },{});

    console.log("Status code counts: ", statusCodeCounts);

    const errorpercentage = errorRate(logs.length, errorLogs.length);
    console.log(`Error Rate : ${errorpercentage.toFixed(2)}%`);


    // endpoint mapping
    const endpointCount = logs.reduce((acc,log) => {

        acc[log.endpoint] = (acc[log.endpoint] || 0) + 1;

        return acc;
    },{});

    console.log("Endpoint counts: ", endpointCount);
    console.log(`Most requested endpoitn : ${mostEndpoint(logs)}`);


  }catch(err){
        console.error(`Error reading file ${filePath} : ${err.message}`);
        process.exitCode = 1;
        return;
    }
}

// converting log into structured JSON
function parseLog(logLine){

    if (typeof logLine !== "string" || !logLine.trim()) {
    return null;
    }

    const parts  = logLine.trim().split(/\s+/);

    //length validation
    if(parts.length !== 6){
        //console.log(`Invalid log format ${logLine}`);
        return null;
    }

    const [date,time,level,method,endpoint,statusCode] = parts; // array destructuring


    const logObject = {
        date: date,
        time: time,
        level: level,
        method: method,
        endpoint: endpoint,
        statusCode: 100 <= Number(statusCode) && Number(statusCode) <= 599 ? Number(statusCode) : null
    };

    if(Number.isInteger(logObject.statusCode) === false){
        //console.log(`Invalid status code in log: ${logLine}`);
        return null;
    }

    return logObject;
}

// error rate
function errorRate(totalLogs, errorLogs){

    return totalLogs > 0 ? (errorLogs / totalLogs) * 100 : 0;

}

// most requested endpoint
function mostEndpoint(logs){

    const endpointCount = logs.reduce((acc,log) => {
        acc[log.endpoint]  = (acc[log.endpoint] || 0) + 1;
        return acc;
    },{})
  // object entries converts objects inot array  based key-value pairs.
    const sortedPoints = Object.entries(endpointCount).sort((a,b) => a[1] - b[1]);
    return sortedPoints.length > 0 ? sortedPoints[sortedPoints.length - 1][0] : null;

}

readLogFile(filePath);