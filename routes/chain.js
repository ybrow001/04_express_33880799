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

const chainRes = (req, res) => {
    res.send(`<h>these are your preferred languages:</h> <p>${langPref}</p?`)
};

router.get("/chain", [chain1, chain2, chainRes]); 

module.exports = router;