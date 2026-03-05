//http server
const http = require('http');
const port=3000;
const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write('<h1>Welcome to My HTTP Server</h1>');
        res.end('This is a simple HTTP server built with Node.js.');

    }
    else if(req.url === '/about'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write('<h1>About Us</h1>');
        res.end("We are a team of passionate developers building web applications with Node.js!");
    }
    else{
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('404 Not Found.The page you are looking for does not exist.');
    }
});
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});