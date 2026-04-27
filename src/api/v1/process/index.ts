import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { processManager } from "../../../services/process-manager.js";
import {
  createProcessSchema,
  getProcessStatusSchema,
  getProcessResultSchema,
} from "./schemas.js";

const processRoutes: FastifyPluginAsyncZod = async (fastify) => {
  fastify.post(
    "/",
    { schema: createProcessSchema },
    async (request, reply) => {
      const { a, b } = request.body;
      const id = processManager.create(a, b);
      return reply.status(201).send({ id });
    }
  );

  fastify.get(
    "/:id/status",
    { schema: getProcessStatusSchema },
    async (request, reply) => {
      const process = processManager.getProcess(request.params.id);
      if (!process) {
        return reply.status(404).send({ error: "Process not found" });
      }
      return { id: process.id, status: process.status };
    }
  );

  fastify.get(
    "/:id",
    { schema: getProcessResultSchema },
    async (request, reply) => {
      const process = processManager.getProcess(request.params.id);
      if (!process) {
        return reply.status(404).send({ error: "Process not found" });
      }
      return { id: process.id, status: process.status, result: process.result };
    }
  );
};

export default processRoutes;
