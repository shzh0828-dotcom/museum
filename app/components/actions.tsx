"use client";

import { useEffect, useRef, useState } from "react";

export function CitySelector() {
  const [open, setOpen] = useState(false);
  return (
    <div className="city-selector">
      <button className="city-button" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>上海 <span>⌄</span></button>
      {open && <div className="city-menu"><strong>首发城市</strong><button type="button" onClick={() => setOpen(false)}>上海 <span>已开放</span></button><button type="button" disabled>杭州 <span>筹备中</span></button><button type="button" disabled>南京 <span>筹备中</span></button></div>}
    </div>
  );
}

export function FavoriteButton({ id, label = "收藏" }: { id: string; label?: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(window.localStorage.getItem(`favorite:${id}`) === "1"); }, [id]);
  function toggle() {
    const next = !saved;
    setSaved(next);
    window.localStorage.setItem(`favorite:${id}`, next ? "1" : "0");
  }
  return <button className={saved ? "is-saved" : ""} type="button" aria-pressed={saved} onClick={toggle}>{saved ? "✓ 已收藏" : `＋ ${label}`}</button>;
}

export function InfoDialogButton({ children, title, message }: { children: React.ReactNode; title: string; message: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <><button type="button" onClick={() => dialog.current?.showModal()}>{children}</button><dialog className="info-dialog" ref={dialog}><button className="dialog-close" aria-label="关闭" onClick={() => dialog.current?.close()}>×</button><span className="brand-mark">馆</span><h2>{title}</h2><p>{message}</p><button className="dialog-confirm" onClick={() => dialog.current?.close()}>知道了</button></dialog></>;
}
