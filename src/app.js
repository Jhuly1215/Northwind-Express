// App entry point
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const routes = require("./routes");
const { errorHandler } = require("./middlewares/errorHandler");

function createApp() {
    const app = express();

    app.use(helmet());
    app.use(cors());
    app.use(express.json({ limit: "1mb" }));
    app.use(morgan("dev"));

    app.use(routes);

    app.use(errorHandler);
    return app;
}

module.exports = { createApp };
