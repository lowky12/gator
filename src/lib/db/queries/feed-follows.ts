import { db } from "..";
import { eq, and, getTableColumns } from "drizzle-orm";
import { users, feeds, feedFollows } from "../schema";

export async function createFeedFollow(userId: string, feedId: string) {
    const [newFeedFollow] = await db
        .insert(feedFollows)
        .values({ feedId, userId })
        .returning();

    const [result] = await db
        .select({
            ...getTableColumns(feedFollows),
            feedName: feeds.name,
            userName: users.name,
        })
        .from(feedFollows)
        .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
        .innerJoin(users, eq(feedFollows.userId, users.id))
        .where(
            and(
                eq(feedFollows.id, newFeedFollow.id),
                eq(users.id, newFeedFollow.userId),
            ),
        );

    return result;
}

export async function getFeedFollowsForUser(id: string) {
    const result = await db.select({
        ...getTableColumns(feedFollows),
        feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, id));

    return result;
}

export async function deleteFeedFollow(feedId: string, userId: string) {
    const [result] = await db.delete(feedFollows).where(and(eq(feedFollows.feedId, feedId), eq(feedFollows.userId, userId))).returning();

    return result;
}