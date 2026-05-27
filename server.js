const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3003;
const HOST = '127.0.0.1';

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const queryParams = parsedUrl.query;
    const queryKeys = Object.keys(queryParams);

    if (queryKeys.length === 0) {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello, World!');
        return;
    }

    // Параметр ?users
    if (queryKeys.length === 1 && queryParams.users !== undefined) {
        const filePath = path.join(__dirname, 'data', 'users.json');
        
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);
        });
        return;
    }

    if (queryParams.hello !== undefined) {
        const name = queryParams.hello;
        
        if (name === '') {
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('Enter a name');
            return;
        }
        
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Hello, ${name}.`);
        return;
    }

    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end();
});

server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
});