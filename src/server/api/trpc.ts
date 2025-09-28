import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";
import { db } from "~/lib/db";

/**
 * 1. CONTEXT
 */
export const createTRPCContext = async () => {
  return {
    db,
    session: null, // Session will be handled in middleware
  };
};

/**
 * 2. INITIALIZATION
 */
const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

/**
 * 3. ROUTER & PROCEDURE HELPERS
 */
export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;

// For now, we'll handle auth differently in App Router
export const protectedProcedure = t.procedure;