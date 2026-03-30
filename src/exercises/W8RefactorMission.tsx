type UserRole = "viewer" | "editor";

interface W8RefactorMissionProps {
  role?: UserRole;
}

export function W8RefactorMission({ role = "viewer" }: W8RefactorMissionProps) {
  const isViewer = role === "viewer";
  const canEdit = role === "editor";
  const title = isViewer ? "읽기 전용 문서" : "편집 가능한 문서";
  const helpMessage = canEdit
    ? "변경 후 저장 버튼을 눌러주세요."
    : "편집 권한이 없어 내용을 볼 수만 있습니다.";

  return (
    <section className="exercise-panel">
      <header className="exercise-header">
        <p className="exercise-week">Week 8</p>
        <h2>코드 품질 리팩터링 실습</h2>
        <p>목표: 읽기 쉬움, 예측 가능성, 책임 분리 관점에서 코드를 다듬기.</p>
      </header>

      <div className="mission-box">
        <h3>해야 할 일</h3>
        <ol>
          <li>`title`, `helpMessage`, 버튼 렌더링을 별도 함수나 컴포넌트로 분리하세요.</li>
          <li>`isViewer`, `canEdit`보다 더 읽기 쉬운 이름이 있는지 검토하세요.</li>
          <li>viewer/editor 조건이 더 늘어나도 버티는 구조로 바꿔 보세요.</li>
        </ol>
      </div>

      <article className="card">
        <h3>{title}</h3>
        <p>{helpMessage}</p>
        {canEdit ? (
          <div className="row">
            <button type="button">임시 저장</button>
            <button type="button">최종 저장</button>
          </div>
        ) : (
          <button type="button" disabled>
            권한 없음
          </button>
        )}
      </article>
    </section>
  );
}
