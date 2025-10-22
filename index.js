// Set up express
const express = require("express");
const app = express();
const port = 8000; 

const mainRoutes = require("./routes/main");
const dateRoute = require("./routes/date");

// Handle the routes
// first so it doesn't try to find date.js in main.js
app.use("/", mainRoutes);
app.use("/", dateRoute);

// app.use((req, res, next) => {
//     console.log("hi :)");
//     next()
// })
// app.use((req, res, next) => {
//     console.log("some middleware processing could be included here.");
//     next()
// })
// app.use("/chain", mainRoutes); // use /chain route after running the prev processes

// Start listening for HTTP requests
app.listen(port, 
    () => console.log(`Node server is running on port ${port}...`));