const http = require('http');

const age = 23;

const server = http.createServer((req,resp) => {
    resp.setHeader("content-Type","text/html");
    resp.write(`
        <html>
        <head>
        <title> HELLO </title>
        </head>
        <body>
        <h1> hi  i am vivek This is vivek gupta </h1>
        <h2> ` + age + `</h2> 
        <h2>` + new Date() + `</h2>
        </body>
        </html>
        `);
        
    resp.end();
})
server.listen(4800);