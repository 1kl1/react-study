import { useState } from "react";
import { initialVotes } from "../data";

export function W5ScheduleVote() {
  const [sessions, setSessions] = useState(initialVotes);
  const [filterOpenOnly, setFilterOpenOnly] = useState(false);

  function handleUpvote(id: number) {
    setSessions((current) =>
      current.map((session) =>
        session.id === id ? { ...session, votes: session.votes + 1 } : session,
      ),
    );
  }

  const visibleSessions = filterOpenOnly
    ? sessions.filter((session) => session.isOpen)
    : sessions;

  return (
    <section className="exercise-panel">
      <header className="exercise-header">
        <p className="exercise-week">Week 5</p>
        <h2>State 실습: 배열 / 객체 업데이트</h2>
        <p>목표: `useState`로 데이터를 관리하고, 불변성을 유지하며 업데이트하기.</p>
      </header>

      <div className="mission-box">
        <h3>해야 할 일</h3>
        <ol>
          <li>각 세션에 `투표 취소` 버튼을 추가하세요.</li>
          <li>세션의 `isOpen` 상태를 토글하는 버튼을 추가하세요.</li>
          <li>`votes`가 가장 높은 세션을 별도 박스로 표시하세요.</li>
        </ol>
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={filterOpenOnly}
          onChange={(event) => setFilterOpenOnly(event.target.checked)}
        />
        열린 세션만 보기
      </label>

      <div className="stack">
        {visibleSessions.map((session) => (
          <article key={session.id} className="card">
            <div className="row-between">
              <div>
                <h3>{session.title}</h3>
                <p>{session.difficulty}</p>
              </div>
              <strong>{session.votes} votes</strong>
            </div>
            <button type="button" onClick={() => handleUpvote(session.id)}>
              +1 vote
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
