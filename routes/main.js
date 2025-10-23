// Create a new router
const express = require("express");
const router = express.Router();
const path = require("path"); // for accessing path of html files

// Handle the main routes
router.get("/", (req, res) => res.send(`<h1>welcome to my new page!</h1>`)); 

router.get("/welcome/:name", (req, res) => {
    let name = req.params.name;
    if(name.length > 0) {
        res.send(`<h>hello ${name}! :)</h>`)
    } 
    else { // not currently working, working fallback below
        name = "mystery vistor";
        res.send(`<h>hello ${name}... o_o</h>`)
    }
});

// simple but longer solution to if statement not working
router.get("/welcome/", (req, res) => { 
    res.send(`<h>hello mystery vistor... o_o</h>`)
});

router.get('/about', (req, res) => res.sendFile(path.join(__dirname,"about.html")))

router.get('/contact', (req, res) => res.send(
    `<h>contact me</h> 
    <p>email: ybrow001@gold.ac.uk</p>`
));

// export the router object so index.js can access it
module.exports = router;
