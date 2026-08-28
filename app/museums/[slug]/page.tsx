import Link from "next/link";
import { catalogMuseums, catalogDetails } from "../../catalog";
import SiteHeader from "../../components/SiteHeader";
import { FavoriteButton, InfoDialogButton } from "../../components/actions";
import MuseumReviews from "../../components/MuseumReviews";

export default async function MuseumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const museum = catalogMuseums.find((item) => item.slug === slug);
  const detail = catalogDetails[slug];

  if (!museum || !detail) return <main className="not-found"><h1>没有找到这家博物馆</h1><Link href="/museums">← 返回博物馆目录</Link></main>;

  return (
    <main>
      <SiteHeader active="museums" />

      <div className="detail-breadcrumb"><Link href="/museums">上海博物馆</Link><span>／</span><span>{museum.name}</span></div>
      <section className="detail-hero">
        <div className={`detail-art ${museum.accent}`}>{"imageUrl" in detail && detail.imageUrl ? <img src={detail.imageUrl} alt={`${museum.name}真实场馆图片`} /> : <div className="detail-artifact" />}<span>{"imageCredit" in detail && detail.imageCredit ? `图片来源 · ${detail.imageCredit}` : "馆见编辑评分"}</span><strong>{museum.score.toFixed(1)}</strong></div>
        <div className="detail-title">
          <p className="eyebrow">{museum.area} · {museum.category}</p>
          <h1>{museum.name}</h1>
          <div className="tags">{museum.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <blockquote>“{detail.verdict}”</blockquote>
          <div className="detail-actions"><FavoriteButton id={`museum:${museum.slug}`} />{detail.reservationUrl ? <a href={detail.reservationUrl} target="_blank" rel="noreferrer">官方预约/参观信息 ↗</a> : <InfoDialogButton title="请查看当期展览公告" message="该馆票价随展览变化，请通过博物馆官方渠道确认当期展览与购票规则。">查看预约方式 ↗</InfoDialogButton>}</div>
        </div>
      </section>

      <section className="detail-content">
        <div className="detail-main">
          <p className="eyebrow">为什么值得去</p><h2>编辑判断</h2><p className="lead">{museum.note}</p>
          <div className="score-panel">
            {detail.scores.map((score) => <div key={score.label}><span>{score.label}</span><div><i style={{ width: `${score.value * 10}%` }} /></div><strong>{score.value.toFixed(1)}</strong></div>)}
          </div>
          <p className="eyebrow detail-section-label">第一次去看什么</p><h2>不可错过</h2>
          <div className="highlight-grid">{detail.highlights.map((item, index) => <article key={item.name}><span>0{index + 1}</span><small>{item.period}</small><h3>{item.name}</h3><p>{item.intro}</p></article>)}</div>
        </div>
        <aside className="visit-card"><h2>参观信息</h2><dl><div><dt>建议时长</dt><dd>{museum.visitLabel}</dd></div><div><dt>票务</dt><dd>{detail.ticket}</dd></div><div><dt>开放时间</dt><dd>{detail.hours}</dd></div><div><dt>位置</dt><dd>{detail.address}</dd></div><div><dt>交通</dt><dd>{detail.transport}</dd></div>{detail.phone && <div><dt>咨询电话</dt><dd>{detail.phone}</dd></div>}</dl><h3 className="visit-tips-title">出发前提醒</h3><ul className="visit-tips">{detail.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul><p>信息核验于 {detail.verifiedAt}</p><a className="source-link" href={detail.sourceUrl} target="_blank" rel="noreferrer">查看来源：{detail.sourceLabel} ↗</a></aside>
      </section>
      <MuseumReviews museumSlug={museum.slug} museumName={museum.name} />
    </main>
  );
}
