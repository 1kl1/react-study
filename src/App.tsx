import { useState } from "react";
import { W4ProfileCards } from "./exercises/W4ProfileCards";
import { W5ScheduleVote } from "./exercises/W5ScheduleVote";
import { W6RenderScope } from "./exercises/W6RenderScope";
import { W7SearchEffect } from "./exercises/W7SearchEffect";
import { W8RefactorMission } from "./exercises/W8RefactorMission";
import type { ExerciseMeta } from "./types";

const exercises: ExerciseMeta[] = [
  {
    id: "week4",
    title: "Week 4 - JSX / Component / Props",
    summary: "정적인 HTML을 컴포넌트와 props 기반 UI로 바꾸는 문제",
    component: W4ProfileCards,
  },
  {
    id: "week5",
    title: "Week 5 - State 기초",
    summary: "배열과 객체 state를 불변하게 업데이트하는 문제",
    component: W5ScheduleVote,
  },
  {
    id: "week6",
    title: "Week 6 - Rerendering / React.memo",
    summary: "리렌더링 범위를 관찰하고 memo로 줄이는 문제",
    component: W6RenderScope,
  },
  {
    id: "week7",
    title: "Week 7 - useEffect / Cleanup",
    summary: "검색 요청과 cleanup을 올바르게 다루는 문제",
    component: W7SearchEffect,
  },
  {
    id: "week8",
    title: "Week 8 - Code Quality",
    summary: "복잡한 UI 코드를 읽기 좋고 예측 가능하게 리팩터링하는 문제",
    component: W8RefactorMission,
  },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(exercises[0].id);
  const selected = exercises.find((exercise) => exercise.id === selectedId) ?? exercises[0];
  const SelectedComponent = selected.component;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <p className="eyebrow">React PDF Practice</p>
        <h1>4주차 ~ 8주차 실습</h1>
        <p className="sidebar-copy">
          각 문제는 PDF 핵심 개념을 바로 손으로 구현해보도록 설계했다.
        </p>
        <nav className="exercise-list" aria-label="exercise list">
          {exercises.map((exercise) => (
            <button
              key={exercise.id}
              type="button"
              className={exercise.id === selectedId ? "exercise-button active" : "exercise-button"}
              onClick={() => setSelectedId(exercise.id)}
            >
              <strong>{exercise.title}</strong>
              <span>{exercise.summary}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main className="workspace">
        <SelectedComponent />
      </main>
    </div>
  );
}
