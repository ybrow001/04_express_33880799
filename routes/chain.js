const express = require("express");
const router = express.Router();
const path = require("path"); // for accessing path of html files

let langPref;

const chain1 = (req, res, next) => {
    console.log("processing can take place here...");
    langPref = req.headers["accept-language"];
    next()
};

const chain2 = (req, res, next) => {
    console.log(`user language preferences: ${langPref}`);
    next()
};

const chainRes = (req, res) => res.send(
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
        <h1>these are your preferred languages:</h1> 
        <p>${langPref}</p>
    </body>
    </html>`
);

router.get("/chain", [chain1, chain2, chainRes]); 

module.exports = router;