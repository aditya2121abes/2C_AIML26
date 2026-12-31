const express = require('express');
const app = express();

const userdata = [
    { id: 1, name: 'deepak', email: 'deepak@gmail.com' },
    { id: 2, name: 'ankit', email: 'ankit@gmail.com' }
];

app.get('/users', (req, res) => {
    res.json(userdata);
});

app.post('/create', (req, res) => {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        const newuser = JSON.parse(body);
        userdata.push(newuser);
        res.send('User created successfully');
    });
});

