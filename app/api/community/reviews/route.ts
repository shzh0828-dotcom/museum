import { catalogMuseums } from "../../../catalog";
import { assertSameOrigin, getCommunityUser, maskPhone } from "../../../community-auth";
import { ensureCommunityTables, getCommunityDb } from "../../../../db/community";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("museum") ?? "";
  if (!catalogMuseums.some((museum) => museum.slug === slug)) return Response.json({ error: "博物馆不存在" }, { status: 404 });
  try {
    await ensureCommunityTables();
    const db = getCommunityDb();
    const rows = await db.prepare(`SELECT r.id, r.rating, r.comment, r.created_at AS createdAt, r.updated_at AS updatedAt, u.phone
      FROM museum_reviews r JOIN community_users u ON u.id = r.user_id
      WHERE r.museum_slug = ? ORDER BY r.updated_at DESC, r.id DESC LIMIT 100`).bind(slug).all<{ id:number; rating:number; comment:string; createdAt:string; updatedAt:string; phone:string }>();
    const reviews = rows.results.map(({ phone, ...review }) => ({ ...review, author: maskPhone(phone) }));
    const rating = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
    return Response.json({ reviews, summary: { count: reviews.length, rating } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "读取评论失败" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const user = await getCommunityUser(request);
    if (!user) return Response.json({ error: "请先登录后再评分" }, { status: 401 });
    const payload = await request.json() as { museumSlug?:string; rating?:number; comment?:string };
    const museumSlug = String(payload.museumSlug ?? "");
    const rating = Number(payload.rating);
    const comment = String(payload.comment ?? "").trim();
    if (!catalogMuseums.some((museum) => museum.slug === museumSlug)) return Response.json({ error: "博物馆不存在" }, { status: 404 });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return Response.json({ error: "评分必须为 1–5 星" }, { status: 400 });
    if (comment.length < 2 || comment.length > 1000) return Response.json({ error: "评论须为 2–1000 个字符" }, { status: 400 });
    await getCommunityDb().prepare(`INSERT INTO museum_reviews (museum_slug, user_id, rating, comment)
      VALUES (?, ?, ?, ?) ON CONFLICT(user_id, museum_slug) DO UPDATE SET rating = excluded.rating, comment = excluded.comment, updated_at = CURRENT_TIMESTAMP`)
      .bind(museumSlug, user.id, rating, comment).run();
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "保存评论失败" }, { status: 500 });
  }
}
