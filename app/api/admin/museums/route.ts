import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { museums } from "../../../../db/schema";
import { getChatGPTUser } from "../../../chatgpt-auth";

async function authorized() {
  return Boolean(await getChatGPTUser());
}

export async function GET() {
  if (!(await authorized())) return Response.json({ error: "请先登录" }, { status: 401 });
  try {
    const rows = await getDb().select().from(museums).orderBy(desc(museums.updatedAt), desc(museums.id));
    return Response.json({ museums: rows });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "读取失败" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await authorized())) return Response.json({ error: "请先登录" }, { status: 401 });
  const payload = await request.json() as Record<string, unknown>;
  const name = String(payload.name ?? "").trim();
  const slug = String(payload.slug ?? "").trim();
  if (!name || !slug) return Response.json({ error: "名称和网址标识为必填项" }, { status: 400 });
  try {
    const score = Math.max(0, Math.min(10, Number(payload.score) || 8));
    const [museum] = await getDb().insert(museums).values({
      cityId: 1,
      name,
      slug,
      area: String(payload.area ?? "待核验"),
      category: String(payload.category ?? "历史艺术"),
      summary: String(payload.summary ?? "待补充"),
      editorVerdict: String(payload.editorVerdict ?? payload.summary ?? "待补充"),
      score,
      collectionScore: score,
      exhibitionScore: score,
      experienceScore: score,
      familyScore: score,
      destinationScore: score,
      visitMinutesMin: Number(payload.visitMinutesMin) || 120,
      visitMinutesMax: Number(payload.visitMinutesMax) || 180,
      verifiedAt: payload.verifiedAt ? String(payload.verifiedAt) : null,
      sourceUrl: payload.sourceUrl ? String(payload.sourceUrl) : null,
      isPublished: Boolean(payload.isPublished),
    }).returning();
    return Response.json({ museum }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "保存失败";
    return Response.json({ error: message.includes("UNIQUE") ? "网址标识已经存在" : message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await authorized())) return Response.json({ error: "请先登录" }, { status: 401 });
  const payload = await request.json() as { id?: number; isPublished?: boolean };
  if (!payload.id) return Response.json({ error: "缺少博物馆 ID" }, { status: 400 });
  try {
    const [museum] = await getDb().update(museums).set({ isPublished: Boolean(payload.isPublished), updatedAt: new Date().toISOString() }).where(eq(museums.id, payload.id)).returning();
    return Response.json({ museum });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "更新失败" }, { status: 500 });
  }
}
