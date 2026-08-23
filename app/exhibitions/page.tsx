import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { featuredExhibitions } from "../data";

export default function ExhibitionsPage() {
  return <main><SiteHeader active="exhibitions" /><section className="listing-hero"><p className="eyebrow">上海 · 展览日历</p><h1>在闭幕之前，去现场看看</h1><p>关注真正值得看的展览，以及出发前必须知道的预约信息。</p></section><section className="editorial-list"><div className="listing-toolbar"><strong>近期精选</strong><span>{featuredExhibitions.length} 个展览</span></div>{featuredExhibitions.map((item, index) => <Link href={`/exhibitions/${item.slug}`} className="editorial-row" key={item.slug}><span className="row-index">0{index + 1}</span><div className="row-date"><strong>{item.closingDate}</strong><small>闭幕</small></div><div><p>{item.museum}</p><h2>{item.title}</h2></div><span className="status">{item.status}</span><b>查看详情 →</b></Link>)}</section></main>;
}
