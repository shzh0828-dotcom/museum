"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type MuseumRow = { id: number; name: string; slug: string; area: string; category: string; score: number; isPublished: boolean; verifiedAt: string | null; updatedAt: string };

export default function AdminDashboard({ editorName }: { editorName: string }) {
  const [items, setItems] = useState<MuseumRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/admin/museums");
    const result = await response.json() as { museums?: MuseumRow[]; error?: string };
    setItems(result.museums ?? []); setMessage(result.error ?? ""); setLoading(false);
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function createMuseum(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const response = await fetch("/api/admin/museums", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json() as { error?: string };
    if (!response.ok) return setMessage(result.error ?? "保存失败");
    event.currentTarget.reset(); setShowForm(false); setMessage("已保存为草稿"); void load();
  }

  async function togglePublished(item: MuseumRow) {
    const response = await fetch("/api/admin/museums", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: item.id, isPublished: !item.isPublished }) });
    if (response.ok) { setMessage(item.isPublished ? "已撤回发布" : "已发布"); void load(); } else setMessage("状态更新失败");
  }

  return <main className="admin-shell"><aside className="admin-sidebar"><div className="brand"><span className="brand-mark">馆</span><span>馆见编辑台</span></div><nav><a className="active" href="#museums">博物馆</a><span>展览 <small>下一阶段</small></span><span>藏品 <small>下一阶段</small></span><span>路线 <small>下一阶段</small></span></nav><div className="admin-user"><span>{editorName.slice(0, 1).toUpperCase()}</span><div><strong>{editorName}</strong><a href="/signout-with-chatgpt?return_to=/">退出</a></div></div></aside><section className="admin-main"><header><div><p>内容管理</p><h1>博物馆档案</h1></div><button onClick={() => setShowForm(!showForm)}>{showForm ? "取消" : "＋ 新建档案"}</button></header>{message && <button className="admin-message" onClick={() => setMessage("")}>{message} ×</button>}{showForm && <form className="admin-form" onSubmit={createMuseum}><h2>新建博物馆档案</h2><label>博物馆名称<input required name="name" placeholder="例如：上海博物馆东馆" /></label><label>网址标识<input required name="slug" pattern="[a-z0-9-]+" placeholder="shanghai-museum-east" /></label><div><label>所在地区<input name="area" placeholder="浦东新区" /></label><label>类型<select name="category"><option>历史艺术</option><option>自然科学</option><option>现当代艺术</option><option>城市文化</option></select></label><label>综合评分<input name="score" type="number" min="0" max="10" step="0.1" defaultValue="8.0" /></label></div><label>编辑摘要<textarea required name="summary" rows={3} /></label><div><label>官方来源<input name="sourceUrl" type="url" placeholder="https://..." /></label><label>核验日期<input name="verifiedAt" type="date" /></label></div><button type="submit">保存草稿</button></form>}<div className="admin-table-head"><span>{loading ? "正在读取…" : `共 ${items.length} 条档案`}</span><span>草稿不会出现在公开页面</span></div><div className="admin-table">{!loading && items.length === 0 ? <div className="admin-empty"><strong>还没有数据库档案</strong><p>点击“新建档案”添加第一家博物馆。</p></div> : items.map((item) => <article key={item.id}><div><span className={`publish-dot ${item.isPublished ? "published" : ""}`} /><div><strong>{item.name}</strong><small>{item.area} · {item.category}</small></div></div><span className="admin-score">{item.score.toFixed(1)}</span><span className={item.verifiedAt ? "verified" : "unverified"}>{item.verifiedAt ? `核验 ${item.verifiedAt}` : "待核验"}</span><button onClick={() => togglePublished(item)}>{item.isPublished ? "撤回" : "发布"}</button></article>)}</div></section></main>;
}
