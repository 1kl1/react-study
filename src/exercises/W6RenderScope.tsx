import { memo, useRef, useState } from "react";

function RenderCount({ label }: { label: string }) {
  const countRef = useRef(0);
  countRef.current += 1;

  return <span className="render-badge">{label}: {countRef.current}</span>;
}

function Decoration({ theme }: { theme: "light" | "dark" }) {
  return (
    <div className={theme === "light" ? "card soft" : "card dark"}>
      <RenderCount label="Decoration render" />
      <p>theme: {theme}</p>
    </div>
  );
}

const MemoDecoration = memo(Decoration);

export function W6RenderScope() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [useMemoVersion, setUseMemoVersion] = useState(false);

  const DecorationComponent = useMemoVersion ? MemoDecoration : Decoration;

  return (
    <section className="exercise-panel">
      <header className="exercise-header">
        <p className="exercise-week">Week 6</p>
        <h2>리렌더링 범위 실습</h2>
        <p>목표: 상태 변경 시 어떤 컴포넌트가 다시 호출되는지 관찰하고 최적화하기.</p>
      </header>

      <div className="mission-box">
        <h3>해야 할 일</h3>
        <ol>
          <li>`count`만 바뀔 때 `Decoration`이 왜 다시 렌더링되는지 설명해 보세요.</li>
          <li>`MemoDecoration`을 켜고 끄면서 차이를 확인하세요.</li>
          <li>직접 별도 자식 컴포넌트를 하나 더 만들고, 어느 쪽이 다시 렌더링되는지 기록하세요.</li>
        </ol>
      </div>

      <div className="row-gap">
        <RenderCount label="Parent render" />
        <div className="row">
          <button type="button" onClick={() => setCount((value) => value + 1)}>
            count +1
          </button>
          <button
            type="button"
            onClick={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
          >
            toggle theme
          </button>
          <button type="button" onClick={() => setUseMemoVersion((value) => !value)}>
            memo {useMemoVersion ? "off" : "on"}
          </button>
        </div>
        <p>count: {count}</p>
        <DecorationComponent theme={theme} />
      </div>
    </section>
  );
}
