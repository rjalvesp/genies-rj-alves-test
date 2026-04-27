import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import apiV1Routes from './v1';

const routes: FastifyPluginAsyncZod = async (fastify) => {
  await fastify.register(apiV1Routes, { prefix: '/v1' })
}

export default routes
