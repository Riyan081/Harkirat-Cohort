const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const users = [];


app.post("/signup", (req, res) => {
 const userName = req.body.username;
 const password = req.body.password;

    if (!userName || !password) {
    return res.status(400).send("Username and password are required");
    }
    if(users.find(user => user.username === userName)) {
        return res.status(400).send("Username already exists");
    }

    users.push({
        username: userName,
        password: password
    })

    res.json({
        message:"you are signed up "
    });

});


app.post("/login", (req, res) => {
    const userName = req.body.username;
    const password = req.body.password;

    const user = users.find(user => user.username=== userName && user.password === password);

    if(!user) {
        return res.status(400).send("Invalid username or password");
    } 

    const token = jwt.sign({ username: user.username }, 'Ren@9822', { expiresIn: '1h' });
    user.token = token;
    return res.json({
        message: "You are logged in",
        token: token
    });


});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get("/me", (req,res)=>{

    const token = req.headers.token;
    const decodeInformation = jwt.verify(token, 'Ren@9822'); //will give username and other information
    const username = decodeInformation.username;

    const user = users.find(user =>user.username === username);

    if(!user) {
        return res.status(401).send("Unauthorized");
    }
    if(user){
        res.json({
            username: user.username,
            password: user.password
        })
    }
})



app.listen(3000);

