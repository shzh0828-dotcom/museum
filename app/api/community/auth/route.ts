import { assertSameOrigin, createPassword, createSession, deleteSession, getCommunityUser, maskPhone, normalizePhone, verifyPassword } from "../../../community-auth";
import { ensureCommunityTables, getCommunityDb } from "../../../../db/community";

export async function GET(request: Request) {
  try { return Response.json({ user: await getCommunityUser(request) }); }
  catch { return Response.json({ user: null }); }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await ensureCommunityTables();
    const payload = await request.json() as { action?:string; phone?:string; password?:string };
    if (payload.action === "logout") {
      const cookie = await deleteSession(request);
      return Response.json({ user: null }, { headers: { "Set-Cookie": cookie } });
    }
    const phone = normalizePhone(payload.phone ?? "");
    const password = payload.password ?? "";
    if (!phone) return Response.json({ error: "请输入有效的手机号（7–15 位数字）" }, { status: 400 });
    const db = getCommunityDb();
    let userId: number;
    if (payload.action === "register") {
      const passwordData = await createPassword(password);
      try {
        const result = await db.prepare("INSERT INTO community_users (phone, password_hash, password_salt, password_iterations) VALUES (?, ?, ?, ?) RETURNING id")
          .bind(phone, passwordData.hash, passwordData.salt, passwordData.iterations).first<{ id:number }>();
        userId = result!.id;
      } catch (error) {
        if (String(error).includes("UNIQUE")) return Response.json({ error: "该手机号已经注册，请直接登录" }, { status: 409 });
        throw error;
      }
    } else if (payload.action === "login") {
      const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
      const recent = await db.prepare("SELECT COUNT(*) AS count FROM community_login_attempts WHERE phone = ? AND ip_address = ? AND attempted_at > datetime('now', '-15 minutes')").bind(phone, ip).first<{ count:number }>();
      if ((recent?.count ?? 0) >= 10) return Response.json({ error: "登录尝试过多，请 15 分钟后再试" }, { status: 429 });
      const row = await db.prepare("SELECT id, password_hash AS hash, password_salt AS salt, password_iterations AS iterations FROM community_users WHERE phone = ?")
        .bind(phone).first<{ id:number; hash:string; salt:string; iterations:number }>();
      const valid = row && await verifyPassword(password, row.hash, row.salt, row.iterations);
      if (!valid) {
        await db.prepare("INSERT INTO community_login_attempts (phone, ip_address) VALUES (?, ?)").bind(phone, ip).run();
        return Response.json({ error: "手机号或密码不正确" }, { status: 401 });
      }
      userId = row.id;
      await db.prepare("DELETE FROM community_login_attempts WHERE phone = ? AND ip_address = ?").bind(phone, ip).run();
    } else {
      return Response.json({ error: "不支持的操作" }, { status: 400 });
    }
    const cookie = await createSession(userId, request);
    return Response.json({ user: { id: userId, maskedPhone: maskPhone(phone) } }, { headers: { "Set-Cookie": cookie } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "操作失败" }, { status: 500 });
  }
}
