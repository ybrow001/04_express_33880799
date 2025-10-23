// Create a new router
const express = require("express");
const router = express.Router();
const path = require("path"); // for accessing path of html files

// Handle the main routes
router.use(express.static(path.join(__dirname, "html_css"))); // make path to css file

router.get("/", (req, res) => res.send(
    `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <!-- <script src="index.js"></script> -->
        <link rel="stylesheet" href="style.css">
        <title>about</title>
    </head>
    <body>
        <h1>welcome to my new page!</h1>
    </body>
    </html>`
)); 

router.get("/welcome/:name", (req, res) => {
    let name = req.params.name;
    res.send(
        `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <!-- <script src="index.js"></script> -->
            <link rel="stylesheet" href="/style.css">
            <title>about</title>
        </head>
        <body>
            <h1>hello ${name}! :)</h1>
        </body>
        </html>`
    )
});

// simple but longer solution to previous if statement in handler above not working
router.get("/welcome/", (req, res) => res.send(
    `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <!-- <script src="index.js"></script> -->
        <link rel="stylesheet" href="/style.css">
        <title>about</title>
    </head>
    <body>
        <h1>hello mystery vistor... o_o</h1>
    </body>
    </html>`
));

router.get('/about', (req, res) => res.sendFile(path.join(__dirname,"html_css", "about.html")));

router.get('/contact', (req, res) => res.send(
    `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <!-- <script src="index.js"></script> -->
        <link rel="stylesheet" href="/style.css">
        <title>about</title>
    </head>
    <body>
        <h1>contact me</h1> 
        <p>email: ybrow001@gold.ac.uk</p>
    </body>
    </html>`
));

// export the router object so index.js can access it
module.exports = router;
