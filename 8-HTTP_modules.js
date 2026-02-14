const http = require('http');


const server = http.createServer((req,res) => {
    if(req.url === '/'){
        res.end('welcome to the main page')
    } else if(req.url === '/about'){
        res.end('this is the about page')
    }
})

server.listen(5000,() => {
    console.log('server running at localhost:5000')
})