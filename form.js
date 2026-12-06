// const http = require('http');
// http.createServer((req, resp) => {
//     resp.writeHead(200,{"content-type": 'text/html'})
//     if(req.url == '/'){
//     resp.write(`
//             <form action="/submit" method="post">
//             <input type="text" placeholder='enter the name' />
//             <input type='text' placeholder='enter the emsil' />
//             <button>Submit</button>
//             </form>

//         `);}
//         else if(req.url == '/submit'){
//             resp.write('<h1> Data Submitted </h1>')
//         }
//     resp.end();
// }).listen(3200);


const http = require('http');
const fs = require('fs');
const queryString = require('querystring');

http.createServer((req, resp) => {
    fs.readFile('html/form.html', 'utf-8', (error, data) =>{
        if(error){
            resp.writeHead(500, {"content-type": 'text/plain'})
            resp.end('internal server error')
            return;
        }
        resp.writeHead(200, {"content-type" : 'text/html'})
        if(req.url == '/'){
            resp.write(data);
        }else if (req.url == '/submit'){
            let dataBody = [];
            req.on('data', (chunk) => {
                dataBody.push(chunk);
            })
            req.on('end', () => {
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = queryString.parse(rawData);
                console.log(readableData);
                let dataString = "My name is " + readableData.name + " and my email is " + readableData.email;
                console.log(dataString);
                // fs.writeFileSync("text/" + readableData.name + ".txt" , dataString);
                // console.log("file created");

                fs.writeFile("text/"+readableData.name+".txt", dataString, 'utf-8', (err) => {
                    if(err){
                        resp.end("internal server error");
                        return false;
                    }else{
                        console.log("file created");
                    }
                })
            })
            resp.write('<h1> Data Submitted </h1>');
        }
    resp.end("test");

    })
    
}).listen(3200);
