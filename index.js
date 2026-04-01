const http = require('node:http');
const fs = require('node:fs');

//Create local server to receive data from
const server = http.createServer((req, res) => {
        if(req.url === "/") {
            fs.readFile('index.html', 'utf8', (err, data) => {
                if (err) {
                    console.log(err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end("Server Error");
                    return;

                }
                res.writeHead(200, { 'Content-Type': 'text/html'});
                res.end(data);
            })
        }
        else if(req.url === "/about") {
            fs.readFile("about.html", 'utf-8', (err, data) => {
                if (err) {
                    console.log(err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end("Server Error");
                    return;

                }
                res.writeHead(200, { 'Content-Type': 'text/html'});
                res.end(data);
            })
        }

        else if(req.url === "/contact-me") {
            fs.readFile("contact-me.html", 'utf-8', (err, data) => {
                if (err) {
                    console.log(err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end("Server Error");
                    return;

                }
                res.writeHead(200, { 'Content-Type': 'text/html'});
                res.end(data);
            })
        }


        else {
            fs.readFile("404.html", 'utf-8', (err, data) => {
                if (err) {
                    console.log(err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end("Server Error");
                    return;

                }
                res.writeHead(404, { 'Content-Type': 'text/html'});
                res.end(data);
            })
        }
});

server.listen(8080, () => {
    console.log("Server running at http://localhost:8080");
});