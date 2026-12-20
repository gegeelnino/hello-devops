
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Hello DevOps</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    margin-top: 100px;
                    background: #f4f6f9;
                }
                h1 {
                    color: #2563eb;
                }
            </style>
        </head>
        <body>
            <h1>Hello World!</h1>
            <p>Welcome to DevOps CI/CD with Jenkins and Docker.</p>
            <p>Application deployed successfully!</p>
        </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});
