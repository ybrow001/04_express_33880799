// Create a new router
const express = require("express");
const router = express.Router();
const path = require("path"); // for accessing path of external html files (?)

// Handle the main routes

router.get("/", (req, res) => res.send("Hello World!")); 

router.get("/welcome/:name", (req, res) => {
    let name = req.params.name;
    if(name.length > 0) {
        res.send(`<h1>hello ${name}! :)</h1>`)
    } 
    else {
        name = "mystery vistor";
        res.send(`<h>hello ${name}... o_o</h1>`)
    }
});

router.get("/welcome/", (req, res) => { 
    res.send(`<h1>hello mystery vistor... o_o</h1>`)
});
// simple but long solution to if statement not working

router.get('/about', (req, res) => res.sendFile(path.join(__dirname,"about.html")))

router.get('/contact', (req, res) => res.send(
    `<h1>contact me</h1> 
    <p>email: ybrow001@gold.ac.uk</p>`
)
);

// router.get("/chain", (req, res) => res.send(`<p>this page is loaded after running two other processes.</p>`)); 

// Export the router object so index.js can access it
module.exports = router;
