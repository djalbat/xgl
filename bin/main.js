"use strict";

const { App } = require("subservience");

const staticRouter = require("./router/static"),
      defaultRouter = require("./router/default");

const app = new App();

app.use(staticRouter);

app.use(defaultRouter);

app.listen(8888);
