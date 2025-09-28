import { z } from "zod";
import {
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";

export const videoRouter = createTRPCRouter({
  // Get paginated feed of videos
  getFeed: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().nullish(),
      })
    )
    .query(async ({ ctx, input }) => {
      const limit = input.limit + 1;
      const videos = await ctx.db.video.findMany({
        take: limit,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              likes: true,
            },
          },
          likes: {
            take: 1, // Just get one like to check if video has likes
          },
        },
      });

      let nextCursor: typeof input.cursor | undefined = undefined;
      if (videos.length > input.limit) {
        const nextItem = videos.pop();
        nextCursor = nextItem!.id;
      }

      return {
        videos: videos.map((video) => ({
          ...video,
          isLiked: Array.isArray(video.likes) ? video.likes.length > 0 : false,
        })),
        nextCursor,
      };
    }),

  // Get user's videos
  getUserVideos: publicProcedure
    .input(
      z.object({
        userId: z.string(), // Required for demo
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().nullish(),
      })
    )
    .query(async ({ ctx, input }) => {
      const limit = input.limit + 1;

      const videos = await ctx.db.video.findMany({
        where: { userId: input.userId },
        take: limit,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              likes: true,
            },
          },
        },
      });

      let nextCursor: typeof input.cursor | undefined = undefined;
      if (videos.length > input.limit) {
        const nextItem = videos.pop();
        nextCursor = nextItem!.id;
      }

      return {
        videos,
        nextCursor,
      };
    }),

  // Create a video (upload metadata)
  create: publicProcedure // Changed to public for now since auth middleware needs work
    .input(
      z.object({
        title: z.string().min(1).max(200).optional(),
        description: z.string().max(1000).optional(),
        fileName: z.string().min(1),
        filePath: z.string().min(1),
        thumbnail: z.string().optional(),
        duration: z.number().positive().optional(),
        userId: z.string().min(1), // For now, pass userId directly
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.video.create({
        data: {
          title: input.title,
          description: input.description,
          fileName: input.fileName,
          filePath: input.filePath,
          thumbnail: input.thumbnail,
          duration: input.duration,
          userId: input.userId,
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              likes: true,
            },
          },
        },
      });
    }),

  // Like/unlike a video
  toggleLike: publicProcedure
    .input(z.object({ 
      videoId: z.string(),
      userId: z.string() // For demo purposes
    }))
    .mutation(async ({ ctx, input }) => {
      const existingLike = await ctx.db.like.findUnique({
        where: {
          userId_videoId: {
            userId: input.userId,
            videoId: input.videoId,
          },
        },
      });

      if (existingLike) {
        // Unlike the video
        await ctx.db.like.delete({
          where: { id: existingLike.id },
        });
        return { liked: false };
      } else {
        // Like the video
        await ctx.db.like.create({
          data: {
            userId: input.userId,
            videoId: input.videoId,
          },
        });
        return { liked: true };
      }
    }),

  // Get video by ID
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const video = await ctx.db.video.findUnique({
        where: { id: input.id },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              likes: true,
            },
          },
        },
      });

      if (!video) {
        throw new Error("Video not found");
      }

      // Increment view count
      await ctx.db.video.update({
        where: { id: input.id },
        data: { views: { increment: 1 } },
      });

      return {
        ...video,
        isLiked: false, // For demo purposes
      };
    }),

  // Delete a video
  delete: publicProcedure
    .input(z.object({ 
      id: z.string(),
      userId: z.string() // For demo purposes
    }))
    .mutation(async ({ ctx, input }) => {
      const video = await ctx.db.video.findUnique({
        where: { id: input.id },
        select: { userId: true },
      });

      if (!video || video.userId !== input.userId) {
        throw new Error("Unauthorized or video not found");
      }

      return ctx.db.video.delete({
        where: { id: input.id },
      });
    }),
});