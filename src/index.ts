import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import apiRoutes from "./api/index.js";

const app = Fastify({ logger: true });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.get("/health", async () => ({ status: "ok" }));
app.register(apiRoutes, { prefix: "/api" });

app.listen({ port: 3000 }).then(() => {
  console.log("Listening on :3000");
});
