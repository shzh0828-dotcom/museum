import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { featuredRoute } from "../data";

export default function RoutesPage() {
  return <main><SiteHeader active="routes" /><section className="listing-hero route-listing-hero"><p className="eyebrow">编辑策划 · 城市漫游</p><h1>少做攻略，多看好馆</h1><p>按一天的真实节奏，组合博物馆、交通与休息时间。</p></section><section className="route-index"><Link href={`/routes/${featuredRoute.slug}`} className="route-feature-card"><div><span>上海 · 一日路线</span><strong>3</strong><small>座博物馆</small></div><article><p className="eyebrow">适合第一次来上海</p><h2>{featuredRoute.title}</h2><p>{featuredRoute.summary}</p><ol>{featuredRoute.stops.map((stop) => <li key={stop.time}><span>{stop.time}</span>{stop.museum}</li>)}</ol><b>查看完整路线 →</b></article></Link></section></main>;
}
