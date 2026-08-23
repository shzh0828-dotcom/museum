import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import { FavoriteButton, InfoDialogButton } from "../../components/actions";
import { featuredRoute } from "../../data";

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== featuredRoute.slug) return <main className="not-found"><h1>没有找到这条路线</h1><Link href="/routes">← 返回精选路线</Link></main>;
  return <main><SiteHeader active="routes" /><div className="detail-breadcrumb"><Link href="/routes">精选路线</Link><span>／</span><span>{featuredRoute.title}</span></div><section className="route-detail-hero"><p className="eyebrow">上海 · 约 8 小时 · 公共交通</p><h1>{featuredRoute.title}</h1><p>{featuredRoute.summary}</p><div className="detail-actions"><FavoriteButton id={`route:${featuredRoute.slug}`} label="收藏路线" /><InfoDialogButton title="路线已准备好" message="地图导航与实时交通将在接入地图服务后开放。目前你可以按照下方时间顺序安排参观。">开始路线 →</InfoDialogButton></div></section><section className="route-timeline">{featuredRoute.stops.map((stop, index) => <article key={stop.time}><div><span>{stop.time}</span><i /></div><section><small>第 {index + 1} 站</small><h2>{stop.museum}</h2><p>{index === 0 ? "上午先看核心常设展，精力最充足时完成高密度馆藏参观。" : index === 1 ? "午饭后用城市历史建立空间感，并为下午行程留出休息时间。" : "在黄浦江边以当代艺术收尾，结束后可继续滨江散步。"}</p><Link href="/museums">查看博物馆档案 →</Link></section></article>)}</section></main>;
}
