// "Who made this and why" for first-time visitors from search or ChatGPT, who meet an unfamiliar site: one person built
// it to answer their own question, it is free, their numbers stay in their browser, and the maker writes openly on a
// Naver blog. SiteStory sits at the bottom of every page (home footer and the static pages' SiteFooter); MakerLine is the
// one-line version under the static pages' breadcrumbs. Website only, not the 앱인토스 build.
// Facts here are the owner's own (blog/concept.md in the project): 5년차 직장인, 2026년 4월 서울 발령. Nothing invented.
// No hooks, so both the client home and the server-rendered pages can use it.
import { FEEDBACK_URL } from "./Feedback.jsx";

const TOSS = typeof process !== "undefined" && process.env.NEXT_PUBLIC_TOSS === "1";
export const BLOG_URL = "https://blog.naver.com/whereismyhouse_";
const MOVED = [2026, 4];  // 서울 발령으로 상경한 달
export const monthsInSeoul = (d = new Date()) => Math.max(1, (d.getFullYear() - MOVED[0]) * 12 + (d.getMonth() + 1 - MOVED[1]));

const link = "font-medium text-primary underline";

export function MakerLine() {
  if (TOSS) return null;
  return (
    <p className="break-keep text-tiny leading-relaxed text-default-500">
      <span aria-hidden="true">🐭 </span>서울 상경 {monthsInSeoul()}개월차 직장인이 만든 무료 사이트 · 실거래가 기반 ·{" "}
      <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className={link}>만든 사람 블로그</a>
    </p>
  );
}

export default function SiteStory() {
  if (TOSS) return null;
  return (
    <section className="flex flex-col gap-2.5 rounded-large border border-default-200 bg-content1 p-4 text-small leading-relaxed text-default-600">
      <div className="flex items-center gap-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-2xl leading-none" aria-hidden="true">🐭</span>
        <div className="flex flex-col">
          <span className="font-bold text-default-800">만든 사람 · 서울 상경 {monthsInSeoul()}개월차 시골쥐</span>
          <span className="text-tiny text-default-500">5년차 직장인 · 지금은 내 집 마련을 위해 돈 모으는 중</span>
        </div>
      </div>
      <p className="break-keep">
        2026년 4월, 회사 발령으로 서울에 올라왔어요. 살 곳을 알아보다 서울 집값에 깜짝 놀랐고, 입사 동기들도 신혼집 때문에 같은 고민을 하고 있었어요.
        그런데 &ldquo;내 돈으로 어디까지 살 수 있지?&rdquo;에 바로 답해 주는 곳이 없어서 직접 만들기 시작했습니다.
      </p>
      <p className="break-keep">
        시세가 아니라 내 소득·모은 돈·대출 규제에서 출발해서, 그 예산으로 닿는 동네를 국토교통부 실거래가로 보여 줘요.
        개인이 만든 무료 사이트이고 데이터는 매일 자동으로 새로 받아요. 입력한 내 조건은 이 브라우저에만 저장되고 운영자에게도 전송되지 않아요.
      </p>
      <p className="break-keep">
        만드는 과정과 제 돈으로 직접 계산해 본 이야기는 <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className={link}>네이버 블로그</a>에 올리고 있어요.
        틀린 숫자나 있었으면 하는 기능은 {FEEDBACK_URL ? <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className={link}>의견 보내기</a> : "의견 보내기"}로 알려 주세요.
        제 도전도 응원해 주세요! <a href="/about/" className="text-primary underline">사이트 소개</a>
      </p>
    </section>
  );
}
