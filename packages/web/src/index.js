"use strict";
const express = require("express");
const { greet } = require("@workspace/shared");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/health", (_req, res) => {
  res.json({ status: "ok", message: greet("pnpm-workspaces") });
});

app.listen(port, () => console.log(`web service listening on port ${port}`));
