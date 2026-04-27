import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import processRoutes from './process';

const routes: FastifyPluginAsyncZod = async (fastify) => {
  await fastify.register(processRoutes, { prefix: '/process' })
}

export default routes