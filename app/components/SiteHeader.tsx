import Link from "next/link";
import { CitySelector } from "./actions";

export default function SiteHeader({ active }: { active?: "museums" | "exhibitions" | "routes" }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="馆见首页"><span className="brand-mark">馆</span><span>馆见</span></Link>
      <nav aria-label="主导航">
        <Link className={active === "museums" ? "active" : ""} href="/museums">找博物馆</Link>
        <Link className={active === "exhibitions" ? "active" : ""} href="/exhibitions">近期展览</Link>
        <Link className={active === "routes" ? "active" : ""} href="/routes">精选路线</Link>
      </nav>
      <CitySelector />
    </header>
  );
}
