import { z } from "zod";
import {
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";

export const userRouter = createTRPCRouter({
  // Simplified public procedures for demo
  getPublicProfile: publicProcedure
    .input(z.object({ userId: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.db.user.findUnique({
        where: { id: input.userId },
        select: {
          id: true,
          username: true,
          name: true,
          image: true,
          bio: true,
          createdAt: true,
          _count: {
            select: {
              videos: true,
              likes: true,
            },
          },
        },
      });
    }),

  getUserStats: publicProcedure
    .input(z.object({ userId: z.string() }))
    .query(async ({ ctx, input }) => {
      const [videoCount, likesReceived, likesGiven] = await Promise.all([
        ctx.db.video.count({ where: { userId: input.userId } }),
        ctx.db.like.count({
          where: { video: { userId: input.userId } },
        }),
        ctx.db.like.count({ where: { userId: input.userId } }),
      ]);

      return {
        videoCount,
        likesReceived,
        likesGiven,
      };
    }),
});