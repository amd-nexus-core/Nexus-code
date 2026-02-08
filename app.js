import express from "express";
import { config } from "./config.js";
import { router } from "./routes.js";

const app = express();
app.use(express.json());
app.use(express.static("web"));
app.use("/api", router);

app.listen(config.port, () => {
  console.log(`🚀 Nexus Core ativa em http://localhost:${config.port}`);
});
