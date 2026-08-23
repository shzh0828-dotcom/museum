import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { FavoriteButton } from "../../components/actions";
import { featuredExhibitions } from "../../data";
import { museumVisuals } from "../../catalog";

export default async function ExhibitionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = featuredExhibitions.find((exhibition) => exhibition.slug === slug);
  if (!item) return <main className="not-found"><h1>没有找到这个展览</h1><Link href="/exhibitions">← 返回展览日历</Link></main>;
  const visual = museumVisuals[item.museumSlug];
  return <main><SiteHeader active="exhibitions" /><div className="detail-breadcrumb"><Link href="/exhibitions">近期展览</Link><span>／</span><span>{item.title}</span></div><section className="feature-detail"><div className="feature-poster"><img src={visual.imageUrl} alt={`${item.title}相关场馆或展品`} /><span>EXHIBITION</span><strong>{item.title}</strong><small>{item.museum} · {visual.imageCredit}</small></div><div className="feature-copy"><p className="eyebrow">{item.status}</p><h1>{item.title}</h1><p className="feature-place">{item.museum} · {item.venue}</p><blockquote>{item.summary}</blockquote><dl><div><dt>展期</dt><dd>{item.startsAt} — {item.endsAt}</dd></div><div><dt>展览地点</dt><dd>{item.venue}</dd></div><div><dt>票务</dt><dd>{item.ticket}</dd></div><div><dt>核验日期</dt><dd>2026-08-23</dd></div></dl><div className="detail-actions"><FavoriteButton id={`exhibition:${item.slug}`} /><a href={item.sourceUrl} target="_blank" rel="noreferrer">官方信息/来源 ↗</a></div><Link className="museum-backlink" href={`/museums/${item.museumSlug}`}>查看 {item.museum} 完整档案 →</Link></div></section></main>;
}
