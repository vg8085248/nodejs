const http = require('http');

const userData = [
    {
        name : 'avi',
        age : 30,
        email: 'avi@gmail.com'
    },
    {
        name : 'samarth',
        age : 50,
        email: 'smarth@gmail.com'   
    },
    {
        name : 'vivek',
        age : 40,
        email: 'vivek@gmail.com'
    }
]

const server = http.createServer((req,resp) => {
    resp.setHeader("Content-Type","application/json");
    resp.write(JSON.stringify(userData));
        
    resp.end();
})
server.listen(6100);