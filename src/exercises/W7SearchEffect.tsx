import { useEffect, useState } from "react";
import { searchBooks } from "../utils/fakeApi";

export function W7SearchEffect() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    async function run() {
      setIsLoading(true);
      const nextResults = await searchBooks(query);

      if (!isCancelled) {
        setResults(nextResults);
        setIsLoading(false);
      }
    }

    run();

    return () => {
      isCancelled = true;
    };
  }, [query]);

  return (
    <section className="exercise-panel">
      <header className="exercise-header">
        <p className="exercise-week">Week 7</p>
        <h2>Effect / Cleanup 실습</h2>
        <p>목표: effect의 실행 시점, dependency, cleanup의 역할을 체감하기.</p>
      </header>

      <div className="mission-box">
        <h3>해야 할 일</h3>
        <ol>
          <li>입력이 비어 있으면 요청을 보내지 않도록 early return을 추가하세요.</li>
          <li>로딩 중에 이전 결과를 유지할지, 비울지 선택해서 구현하세요.</li>
          <li>`setInterval`로 자동 검색을 만들고 stale closure가 생기지 않게 수정해 보세요.</li>
        </ol>
      </div>

      <label className="field">
        <span>책 제목 검색</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="react"
        />
      </label>

      {isLoading ? <p>Loading...</p> : null}

      <ul className="result-list">
        {results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>
    </section>
  );
}
