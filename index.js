// set up express
const express = require("express");
const app = express();
const port = 8000; 

// include own route modules
const mainRoutes = require("./routes/main");
const dateRoute = require("./routes/date");
const chainRoute = require("./routes/chain");

// handle the routes
app.use("/", mainRoutes);
app.use("/", dateRoute);
app.use("/", chainRoute);

// start listening for HTTP requests
app.listen(port, 
    () => console.log(`Node server is running on port ${port}...`));