// Server startup
const { env } = require("./config/env");
const { createApp } = require("./app");

const app = createApp();

app.listen(env.port, () => {
  console.log(`API running on http://localhost:${env.port}`);
});
