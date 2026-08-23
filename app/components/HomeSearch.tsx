"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  return <form className="search" onSubmit={(event) => { event.preventDefault(); router.push(`/museums?query=${encodeURIComponent(query)}`); }}><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="搜索博物馆或展览" placeholder="搜索博物馆、展览或一件藏品" /><button type="submit">开始探索</button></form>;
}
