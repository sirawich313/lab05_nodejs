const express = require("express");
const app = express();

const hostname = '127.0.0.1';
const PORT = 3000;
app.listen(PORT, hostname, () => {
    console.log('Application started and listening on port ${PORT}');
});

app.get('/', (req, res) =>{
    res.setHeader('Content-Type', 'text/html')
    res.send('<h1>Test Page</h1>')
});