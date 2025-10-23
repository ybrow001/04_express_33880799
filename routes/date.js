const express = require("express");
const router = express.Router();
// const path = require("path"); // for accessing path of html files

const date = new Date(); // retrieves current time and date data
let today = [date.getDate(), date.getMonth(), date.getFullYear()];
let time = [date.getHours(), date.getMinutes(), date.getSeconds()];
// variables storing relevant time and date data, accessed via methods of Date object

// handle the date routes
router.get('/date', (req, res) => res.send(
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
        <h1>time and date</h1> 
        <p>
        today's date: ${today[0]}/${today[1]}/${today[2]}
        <br> 
        time at loading of page: ${time[0]}:${time[1]}:${time[2]}
        </p>
    </body>
    </html>`
) ); 
// using date and time data stored in 'today' and 'time' vars in html to display on page

module.exports = router;