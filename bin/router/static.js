"use strict";

const { StaticRouter } = require("subservience");

const { STATIC_DIRECTORY_PATH } = require("../constants");

const staticRouter = new StaticRouter(STATIC_DIRECTORY_PATH);

module.exports = staticRouter;
