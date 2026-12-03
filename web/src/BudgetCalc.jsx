"use client";
// Inline budget check for the static /budget/<n>eok/ pages. Search visitors land on these pages and leave within
// seconds without reaching the app, so the two numbers that decide a budget are asked right here and answered in place
// with the same maxPrice() the app uses, against the same dong medians the page lists. "지도에서 보기" then hands the
// numbers to the app as a saved 내 조건 (only when none is saved yet), so the map opens on this person's budget.
// GA: budget_calc (once, when a result has stayed on screen) and budget_calc_map (the hand-off click).
import { useEffect, useRef, useState } from "react";
import { maxPrice, won } from "./money.js";

const PKEY = "hb-profile-v1";  // same key as useProfile() in lib.js
const track = (name, params) => { try { window.gtag?.("event", name, params); } catch (e) { /* never break the page */ } };
const toNum = (s) => Math.max(0, Math.min(999999, Number(String(s).replace(/[^\d]/g, "")) || 0));

function savedProfile() {
  try { const p = JSON.parse(localStorage.getItem(PKEY) || "null"); return p && p.example === false ? p : null; } catch (e) { return null; }
}

function Field({ label, value, onChange, hint }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="text-tiny font-semibold text-default-600">{label}</span>
      <span className="flex items-center gap-1 rounded-medium border-2 border-default-200 bg-content1 px-3 py-2 focus-within:border-primary">
        <input inputMode="numeric" value={value ? value.toLocaleString("ko-KR") : ""} onChange={(e) => onChange(toNum(e.target.value))}
          placeholder={hint} className="w-full min-w-0 bg-transparent text-medium font-semibold outline-none placeholder:font-normal placeholder:text-default-300" />
        <span className="shrink-0 text-small text-default-500">만원</span>
      </span>
      <span className="h-4 text-tiny text-default-400">{value ? `= ${won(value)}` : ""}</span>
    </label>
  );
}

// rows: [name, gu, guSlug, m84, m59] sorted best location (평당가) first; rate: { pct, month }; page: { v, label, slug }
export default function BudgetCalc({ rows, rate, page }) {
  const [income, setIncome] = useState(0), [cash, setCash] = useState(0), [first, setFirst] = useState(true);
  const [saved, setSaved] = useState(null);
  const sent = useRef(false);
  useEffect(() => { setSaved(savedProfile()); }, []);

  const ready = income > 0 || cash > 0;
  const m = ready ? maxPrice(cash, income, rate.pct, first) : null, P = m?.P ?? 0;
  const fit84 = ready ? rows.filter((r) => r[3] && r[3] <= P) : [];
  const fit59 = ready ? rows.filter((r) => r[4] && r[4] <= P && !(r[3] && r[3] <= P)) : [];
  const top = [...fit84.map((r) => [r, r[3], "84㎡"]), ...fit59.map((r) => [r, r[4], "59㎡"])].slice(0, 3);

  // count a calculation once the visitor has stopped typing for a moment, not on every keystroke
  useEffect(() => {
    if (!ready || sent.current) return undefined;
    const t = setTimeout(() => { sent.current = true; track("budget_calc", { page: page.slug, max_eok: Math.round(P / 10000), first_home: first }); }, 1500);
    return () => clearTimeout(t);
  }, [ready, P, first, page.slug]);

  const toMap = () => {
    track("budget_calc_map", { page: page.slug, max_eok: Math.round(P / 10000), had_profile: !!saved });
    if (!saved) {
      try {
        localStorage.setItem(PKEY, JSON.stringify({ household: "single", income, cash, saving: 0, marry: 0, partnerIncome: 0, partnerCash: 0, partnerSaving: 0, firstHome: first, example: false }));
      } catch (e) { /* private window: the app opens with the example */ }
    }
    window.location.href = "/#map";
  };

  const diff = P - page.v;
  return (
    <section className="flex flex-col gap-3 rounded-large border-2 border-primary-200 bg-content1 p-4 shadow-small">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-medium font-bold">내 돈으로는 어디까지 닿을까?</h2>
        <p className="break-keep text-small text-default-500">두 칸만 넣으면 이 자리에서 바로 계산해요. 입력한 숫자는 어디에도 보내지 않아요.</p>
      </div>

      <div className="flex gap-2">
        <Field label="연소득 (세전)" value={income} onChange={setIncome} hint="예: 6,000" />
        <Field label="지금 모은 돈" value={cash} onChange={setCash} hint="예: 30,000" />
      </div>
      <label className="flex items-center gap-2 text-small text-default-600">
        <input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--heroui-primary))]" />
        생애 첫 집이에요 (대출 LTV 70%)
      </label>

      {ready ? (
        <div className="flex flex-col gap-3 rounded-large bg-primary-50 p-3">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <div className="flex flex-col">
              <span className="text-tiny text-default-500">살 수 있는 최대 가격 (추정)</span>
              <span className="text-2xl font-bold text-primary">{won(P)}</span>
            </div>
            <span className="text-tiny text-default-500">대출 {won(m.loan)} · 한도를 정한 것: {m.binding}</span>
          </div>
          <p className="break-keep text-small text-default-700">
            84㎡로 닿는 동네 <b>{fit84.length}곳</b>{fit59.length > 0 && <>, 59㎡까지 넓히면 <b>{fit84.length + fit59.length}곳</b></>} (전체 {rows.length}곳 중).
            {" "}{diff >= 0 ? <>이 페이지 기준({page.label})보다 <b>{won(diff)}</b> 여유가 있어요.</> : <>이 페이지 기준({page.label})까지 <b>{won(-diff)}</b> 모자라요.</>}
          </p>
          {top.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {top.map(([r, v, area]) => (
                <a key={r[0] + r[1]} href={`/gu/${r[2]}/`} className="rounded-full bg-content1 px-3 py-1 text-small shadow-small">
                  <b>{r[0]}</b> <span className="text-default-500">{r[1]} · {area} {won(v)}</span>
                </a>
              ))}
            </div>
          )}
          <button type="button" onClick={toMap} className="rounded-large bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
            {saved ? "저장된 내 조건으로 지도에서 보기 →" : "이 예산으로 지도에서 동네 보기 →"}
          </button>
          <p className="text-tiny text-default-400">금리 {rate.pct}%({rate.month}) + 스트레스 3%p, 30년 상환, 취득세·중개보수를 뺀 추정이에요. 지도 보기를 누르면 이 숫자가 이 브라우저에만 저장돼요.</p>
        </div>
      ) : (
        <p className="rounded-large bg-default-100 px-3 py-2 text-small text-default-500">연소득이나 모은 돈을 넣으면 여기에 최대 가격과 닿는 동네 수가 나와요.</p>
      )}
    </section>
  );
}
