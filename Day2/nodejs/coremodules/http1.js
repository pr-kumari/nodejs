const http = require('http');
http.createServer((req, res) => {

    //send a chunck of reponse body
    res.write('Hello World! This is my first Node js Application');

    //singals server that all res body has been sent
    res.end();
}).listen(3000);

console.log('Server running at http://localhost:3000');