const fs = require('fs');

// fs.writeFileSync("files/apple.txt", "This is a fruit");
// fs.writeFileSync("files/banana.txt", "This is a fruit");

// fs.unlinkSync("files/banana.txt");

// const data = fs.readFileSync('files/apple.txt',"utf-8");

// console.log(data);

// fs.appendFileSync("files/apple.txt", " and this is a good for health");

const operation = process.argv[2];
const name = process.argv[3];
const fullname = "files/"+ name + ".txt";
if(operation == 'write'){
    const content = process.argv[4];
    fs.writeFileSync(fullname, content);
}else if(operation == 'read'){
    let data = fs.readFileSync(fullname,"utf-8");
    console.log(data);
}else if(operation == 'update'){
    const content = process.argv[4];
    let data = fs.appendFileSync(fullname, content);
}else if(operation == 'delete'){
    fs.unlinkSync(fullname);
}else{
    console.log("operation not found");
}


