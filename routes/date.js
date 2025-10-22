const express = require("express");
const router = express.Router();
// const path = require("path"); // for accessing path of external html files (?)

const date = new Date(); // retrieves current time and date data
let today = [date.getDate(), date.getMonth(), date.getFullYear()];
let time = [date.getHours(), date.getMinutes(), date.getSeconds()];
// variables storing relevant time and date data, accessed via methods of Date object

// Handle the date routes

router.get('/date', (req, res) => res.send(
    `<h1>date</h1> 
    <p>
    today's date: ${today[0]}/${today[1]}/${today[2]}
    <br> time at loading of page: ${time[0]}:${time[1]}:${time[2]}
    </p>`
) // using date and time data stored in 'today' and 'time' vars in html to display
);

// Export the router object so index.js can access it
module.exports = router;