import { featuredExhibitions, featuredMuseums, featuredRoute } from "./data";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import HomeSearch from "./components/HomeSearch";
import { FavoriteButton } from "./components/actions";

const homepageVisuals: Record<string, { src: string; alt: string; credit: string }> = {
  hero: {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Museum%20East%2020241201.jpg?width=1800",
    alt: "上海博物馆东馆建筑实景",
    credit: "上海博物馆东馆 · Nat4Eben / CC BY-SA 4.0",
  },
  "shanghai-museum-east": {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Meseum%20East%20hall.jpg?width=1200",
    alt: "上海博物馆东馆大厅实景",
    credit: "上海博物馆东馆 · Alexey Yakovlev / CC0",
  },
  "shanghai-natural-history-museum": {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shanghai%20Natural%20History%20Museum%20%28New%29%2002.JPG?width=1200",
    alt: "上海自然博物馆新馆建筑实景",
    credit: "上海自然博物馆 · SSYoung / CC BY-SA 4.0",
  },
  "west-bund-museum": {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Appearance%20of%20west%20bund%20museum%20shanghai%2C%20June%202020.jpg?width=1200",
    alt: "上海西岸美术馆建筑实景",
    credit: "西岸美术馆 · Lcsun / CC BY-SA 4.0",
  },
};

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">不只是去过，而是真正看懂</p>
          <h1>下一座博物馆，<br />值得你专程出发。</h1>
          <p className="hero-intro">
            从镇馆之宝到亲子路线，用可信、好懂的观展指南，
            帮你决定去哪、看什么、怎么逛。
          </p>
          <HomeSearch />
          <div className="quick-links" aria-label="热门搜索">
            <span>大家在找</span>
            <a href="#museums">亲子友好</a>
            <a href="#exhibitions">即将闭幕</a>
            <a href="#routes">周末一日</a>
          </div>
        </div>
        <div className="hero-art" aria-label="本周精选：上海博物馆东馆">
          <img src={homepageVisuals.hero.src} alt={homepageVisuals.hero.alt} />
          <small className="hero-credit">{homepageVisuals.hero.credit}</small>
          <div className="editor-card">
            <span>本周编辑精选</span>
            <strong>上海博物馆东馆</strong>
            <small>青铜器馆 · 值得专程</small>
          </div>
        </div>
      </section>

      <section className="section" id="museums">
        <div className="section-heading">
          <div>
            <p className="eyebrow">上海 · 精选馆藏</p>
            <h2>从这三座馆开始</h2>
          </div>
          <Link className="text-link" href="/museums">查看全部 38 家 <span>→</span></Link>
        </div>
        <div className="museum-grid">
          {featuredMuseums.slice(0, 3).map((museum) => (
            <article className="museum-card" key={museum.name}>
              <div className={`museum-visual ${museum.accent}`}>
                <img
                  src={homepageVisuals[museum.slug].src}
                  alt={homepageVisuals[museum.slug].alt}
                />
                <span className="score"><strong>{museum.score.toFixed(1)}</strong><small>/ 10</small></span>
                <span className="area">{museum.area}</span>
                <small className="museum-credit">{homepageVisuals[museum.slug].credit}</small>
              </div>
              <div className="museum-body">
                <h3>{museum.name}</h3>
                <div className="tags">
                  {museum.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <p>{museum.note}</p>
                <div className="card-foot">
                  <span>◷ {museum.visitLabel}</span>
                  <FavoriteButton id={`museum:${museum.slug}`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="exhibition-section" id="exhibitions">
        <div className="section-heading light-heading">
          <div>
            <p className="eyebrow">别错过 · 近期特展</p>
            <h2>正在上海发生</h2>
          </div>
          <Link className="text-link" href="/exhibitions">查看展览日历 <span>→</span></Link>
        </div>
        <div className="exhibition-list">
          {featuredExhibitions.slice(0, 3).map((exhibition, index) => (
            <article key={exhibition.title}>
              <div className="date"><strong>{exhibition.closingDate}</strong><small>闭幕</small></div>
              <div className="exhibition-index">0{index + 1}</div>
              <div className="exhibition-name">
                <h3>{exhibition.title}</h3>
                <p>{exhibition.museum}</p>
              </div>
              <span className="status">{exhibition.status}</span>
              <Link href={`/exhibitions/${exhibition.slug}`} aria-label={`查看${exhibition.title}`}>↗</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="route-section" id="routes">
        <div>
          <p className="eyebrow">一天也能看得尽兴</p>
          <h2>{featuredRoute.title}</h2>
          <p>{featuredRoute.summary}</p>
        </div>
        <ol>
          {featuredRoute.stops.map((stop) => (
            <li key={stop.time}><span>{stop.time}</span> {stop.museum}</li>
          ))}
        </ol>
        <Link className="route-button" href={`/routes/${featuredRoute.slug}`}>查看完整路线 →</Link>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark">馆</span><span>馆见</span></div>
        <p>为每一次真正有收获的参观。</p>
        <span>首发城市 · 上海</span>
      </footer>
    </main>
  );
}
