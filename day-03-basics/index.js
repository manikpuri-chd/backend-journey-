const express = require('express');

const app = express();

app.get('/',(req, res) => {
    return res.send('Home Page');
});

app.get('/about',(req, res) => {
    return res.send(`Hi - ${req.query.myname}`);
});

app.listen(5000, () => {
    console.log('Server is listening on port 5000');
});