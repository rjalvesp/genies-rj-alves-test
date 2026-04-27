import { z } from "zod";

const processStatusEnum = z.enum(["pending", "processing", "completed"]);

const processIdParams = z.object({
  id: z.string().uuid(),
});

const notFoundResponse = z.object({
  error: z.string(),
});

export const createProcessSchema = {
  body: z.object({
    a: z.number(),
    b: z.number(),
  }),
  response: {
    201: z.object({
      id: z.string().uuid(),
    }),
  },
} as const;

export const getProcessStatusSchema = {
  params: processIdParams,
  response: {
    200: z.object({
      id: z.string().uuid(),
      status: processStatusEnum,
    }),
    404: notFoundResponse,
  },
} as const;

export const getProcessResultSchema = {
  params: processIdParams,
  response: {
    200: z.object({
      id: z.string().uuid(),
      status: processStatusEnum,
      result: z.number().nullable(),
    }),
    404: notFoundResponse,
  },
} as const;
