import { members } from "../data";

interface ProfileCardProps {
  name: string;
  role: string;
  location: string;
}

function ProfileCard({ name, role, location }: ProfileCardProps) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>{role}</p>
      <p>{location}</p>
    </article>
  );
}

export function W4ProfileCards() {
  return (
    <section className="exercise-panel">
      <header className="exercise-header">
        <p className="exercise-week">Week 4</p>
        <h2>JSX / Component / Props 실습</h2>
        <p>
          목표: 정적인 HTML 사고방식 대신, 데이터를 기반으로 UI를 반복 렌더링하는 연습.
        </p>
      </header>

      <div className="mission-box">
        <h3>해야 할 일</h3>
        <ol>
          <li>`ProfileCard`에 `isActive` prop을 추가하고 상태 배지를 표시하세요.</li>
          <li>비활성 멤버는 `숨기기/보이기` 버튼으로 토글할 수 있게 만들어 보세요.</li>
          <li>role이 `Frontend`인 카드에는 별도 강조 스타일을 추가하세요.</li>
        </ol>
      </div>

      <div className="preview-grid">
        {members.map((member) => (
          <ProfileCard
            key={member.id}
            name={member.name}
            role={member.role}
            location={member.location}
          />
        ))}
      </div>
    </section>
  );
}
