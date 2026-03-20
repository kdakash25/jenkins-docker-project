const http = require('http');

const server = http.createServer((req, res) => {
    res.write("Hello from Jenkins CI/CD Project 🚀");
    res.end();
});

server.listen(8080, () => {
    console.log("Server running on port 8080");
});