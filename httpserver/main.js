const express = require('express')
const port = 3007;

const app = express();

app.get('/', (req, res) => {
    res.send("Hello World")
})

app.listen(port);