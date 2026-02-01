import express from 'express';
import bodyParser from 'body-parser';
import { exec } from 'node:child_process';

const PORT = 3000;

function main(): void {
    const app = express();
    const jsonParser = bodyParser.json()
    app.post('/deploy', jsonParser, deploy);
    app.listen(PORT);
}

// Literally the only API lol -- just accepts a team name and spins
// up the hard-coded challenge setup with that name
function deploy(request: express.Request, response: express.Response): void {
    const body = request.body;
    let error: {message: string} = { message: ""};

    if ("name" in request.body) {
        const name = request.body.name;
        if (/[A-Za-z0-9]+[A-Za-z0-9-]*/.test(request.body.name)){
            console.log(`Spinning up ${request.body.name}.ctf.phlcode.club`);
            // Command to docker run the challenge container/compose with the name in question
            // Command to associate container with Caddy
            exec(`docker container list`, (statusCode, stdout, stderr) => {
                response.status(200).send(stdout);
            });
            return;
        }
        error.message = "Request failed name validation";
        console.log(error);
        response.status(400).send(error);
        return;
    }
    error.message = "Parameter 'name' not provided";
    console.log(error);
    response.status(400).send(error);
}

main();
