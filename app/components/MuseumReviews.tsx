"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Review = { id:number; rating:number; comment:string; author:string; updatedAt:string };
type User = { id:number; maskedPhone:string };

export default function MuseumReviews({ museumSlug, museumName }: { museumSlug:string; museumName:string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [summary, setSummary] = useState({ count:0, rating:0 });
  const [user, setUser] = useState<User | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const loadReviews = useCallback(async () => {
    const response = await fetch(`/api/community/reviews?museum=${encodeURIComponent(museumSlug)}`);
    if (response.ok) {
      const data = await response.json();
      setReviews(data.reviews); setSummary(data.summary);
    }
  }, [museumSlug]);

  useEffect(() => {
    void loadReviews();
    void fetch("/api/community/auth").then((response) => response.json()).then((data) => setUser(data.user));
  }, [loadReviews]);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const response = await fetch("/api/community/auth", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ action:mode, phone:form.get("phone"), password:form.get("password") }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setMessage(data.error ?? "操作失败");
    setUser(data.user); setMessage(mode === "register" ? "注册成功，现在可以发表评论。" : "登录成功。");
    formElement.reset();
  }

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const response = await fetch("/api/community/reviews", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ museumSlug, rating, comment }) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setMessage(data.error ?? "保存失败");
    setComment(""); setMessage("你的评分和评论已发布；再次提交会更新原评论。"); await loadReviews();
  }

  async function logout() {
    await fetch("/api/community/auth", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ action:"logout" }) });
    setUser(null); setMessage("已退出登录。");
  }

  return <section className="community-section" aria-labelledby="community-title">
    <div className="community-heading"><div><p className="eyebrow">真实参观者体验</p><h2 id="community-title">评分与评论</h2></div><div className="community-score"><strong>{summary.count ? summary.rating.toFixed(1) : "—"}</strong><span>★★★★★</span><small>{summary.count} 条评价</small></div></div>
    <p className="community-intro">任何人都能阅读评价。注册或登录后，你可以为{museumName}打分并分享实际参观体验。</p>

    {user ? <form className="review-form" onSubmit={submitReview}>
      <div className="signed-in-row"><span>当前用户：{user.maskedPhone}</span><button type="button" onClick={logout}>退出</button></div>
      <fieldset><legend>你的评分</legend><div className="star-picker">{[1,2,3,4,5].map((star) => <button key={star} type="button" className={star <= rating ? "selected" : ""} onClick={() => setRating(star)} aria-label={`${star} 星`} aria-pressed={star === rating}>★</button>)}</div></fieldset>
      <label>你的评论<textarea value={comment} onChange={(event) => setComment(event.target.value)} minLength={2} maxLength={1000} required rows={4} placeholder="例如：最值得看的展厅、排队情况、亲子体验或避坑建议……" /></label>
      <button className="community-primary" disabled={busy}>{busy ? "正在发布…" : "发布评分与评论"}</button>
    </form> : <div className="auth-panel">
      <div className="auth-tabs"><button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>登录</button><button className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>注册</button></div>
      <form onSubmit={authenticate}><label>手机号<input name="phone" type="tel" autoComplete="username" inputMode="tel" required placeholder="手机号将作为用户名" /></label><label>密码<input name="password" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} minLength={8} maxLength={128} required placeholder="至少 8 个字符" /></label><button className="community-primary" disabled={busy}>{busy ? "请稍候…" : mode === "register" ? "注册并登录" : "登录后评论"}</button></form>
      <small>手机号只作为登录用户名；公开评论仅显示脱敏号码。本版本不发送短信验证码。</small>
    </div>}
    {message && <p className="community-message" role="status">{message}</p>}
    <div className="review-list">{reviews.length ? reviews.map((review) => <article key={review.id}><header><strong>{review.author}</strong><span>{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</span><time>{new Date(review.updatedAt.replace(" ", "T") + "Z").toLocaleDateString("zh-CN")}</time></header><p>{review.comment}</p></article>) : <div className="no-reviews"><strong>还没有参观者评价</strong><p>登录后成为第一个分享体验的人。</p></div>}</div>
  </section>;
}
