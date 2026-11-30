// "Who made this and why" at the bottom of every page (home footer and the static pages' SiteFooter): first-time
// visitors from search or ChatGPT meet an unfamiliar site, so tell them plainly that one person built it to answer
// their own question, that it is free, and that their numbers stay in their browser. Website only, not the 앱인토스 build.
// No hooks, so both the client home and the server-rendered pages can use it.
import { FEEDBACK_URL } from "./Feedback.jsx";

const TOSS = typeof process !== "undefined" && process.env.NEXT_PUBLIC_TOSS === "1";

export default function SiteStory() {
  if (TOSS) return null;
  return (
    <section className="flex flex-col gap-2 rounded-large border border-default-200 bg-content1 p-4 text-small leading-relaxed text-default-600">
      <div className="flex items-center gap-2">
        <span className="text-2xl leading-none" aria-hidden="true">🏠</span>
        <div className="flex flex-col">
          <span className="font-bold text-default-800">서울 내집마련 전략판</span>
          <span className="text-tiny text-default-500">시세가 아니라, 내 돈에서 출발하는 집 찾기</span>
        </div>
      </div>
      <p className="break-keep">
        첫 집을 알아보다 보니 &ldquo;내 돈으로 어디까지 살 수 있지?&rdquo;에 바로 답해 주는 곳이 없었어요. 그래서 제가 쓰려고 직접 만들기 시작했습니다.
        내 소득·모은 돈·대출 규제로 예산을 계산하고, 그 예산으로 닿는 동네를 국토교통부 실거래가로 보여 줘요.
      </p>
      <p className="break-keep">
        개인이 만들고 운영하는 무료 사이트예요. 데이터는 매일 자동으로 새로 받고, 입력한 내 조건은 이 브라우저에만 저장돼 운영자에게도 전송되지 않아요.
      </p>
      <p className="break-keep">
        틀린 숫자나 있었으면 하는 기능이 있으면
        {FEEDBACK_URL ? <> <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">의견 보내기</a>로</> : " 의견 보내기로"} 알려 주세요. 하나씩 고쳐 나가고 있어요.
        {" "}<a href="/about/" className="text-primary underline">사이트 소개 더 보기</a>
      </p>
    </section>
  );
}
