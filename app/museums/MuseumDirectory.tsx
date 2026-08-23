"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MuseumCard } from "../data";
import { museumVisuals } from "../catalog";

const categories = ["全部", "历史艺术", "自然科学", "现当代艺术", "城市文化"] as const;

export default function MuseumDirectory({ museums, initialQuery = "" }: { museums: MuseumCard[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<(typeof categories)[number]>("全部");
  const [freeOnly, setFreeOnly] = useState(false);
  const [familyOnly, setFamilyOnly] = useState(false);

  const results = useMemo(() => museums.filter((museum) => {
    const searchText = `${museum.name} ${museum.area} ${museum.tags.join(" ")}`.toLowerCase();
    return searchText.includes(query.trim().toLowerCase())
      && (category === "全部" || museum.category === category)
      && (!freeOnly || museum.free)
      && (!familyOnly || museum.familyFriendly);
  }), [museums, query, category, freeOnly, familyOnly]);

  return (
    <>
      <section className="directory-hero">
        <p className="eyebrow">上海博物馆目录</p>
        <h1>找到适合你的那一座馆</h1>
        <p>按兴趣、同行人和参观方式筛选。评分是起点，编辑理由才是判断依据。</p>
        <label className="directory-search">
          <span aria-hidden="true">⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索馆名、地区或标签" />
        </label>
      </section>

      <section className="directory-layout">
        <aside className="filters" aria-label="筛选博物馆">
          <div className="filter-head"><strong>筛选</strong><button type="button" onClick={() => { setQuery(""); setCategory("全部"); setFreeOnly(false); setFamilyOnly(false); }}>重置</button></div>
          <fieldset>
            <legend>博物馆类型</legend>
            {categories.map((item) => (
              <label key={item}><input type="radio" name="category" checked={category === item} onChange={() => setCategory(item)} /> {item}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>参观偏好</legend>
            <label><input type="checkbox" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} /> 免费参观</label>
            <label><input type="checkbox" checked={familyOnly} onChange={(event) => setFamilyOnly(event.target.checked)} /> 亲子友好</label>
          </fieldset>
        </aside>

        <div className="directory-results">
          <div className="results-head"><span>找到 <strong>{results.length}</strong> 家博物馆</span><small>按编辑推荐排序</small></div>
          {results.length ? (
            <div className="directory-grid">
              {results.map((museum) => (
                <Link className="directory-card" href={`/museums/${museum.slug}`} key={museum.slug}>
                  <div className={`directory-visual ${museum.accent}`}>{museumVisuals[museum.slug]?.imageUrl && <img src={museumVisuals[museum.slug].imageUrl} alt={`${museum.name}场馆或代表展品`} />}<span>{museum.area}</span><strong>{museum.score.toFixed(1)}</strong></div>
                  <div className="directory-card-body">
                    <p>{museum.category}</p><h2>{museum.name}</h2>
                    <div className="tags">{museum.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <p className="directory-note">{museum.note}</p>
                    <footer><span>◷ {museum.visitLabel}</span><strong>查看档案 →</strong></footer>
                  </div>
                </Link>
              ))}
            </div>
          ) : <div className="empty-state"><strong>暂时没有匹配的博物馆</strong><p>试试减少筛选条件，或搜索另一个关键词。</p></div>}
        </div>
      </section>
    </>
  );
}
