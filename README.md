# React + TypeScript 실습 세트

PDF `4주차 ~ 8주차` 내용을 기준으로 만든 연습용 프로젝트다.

## PDF에서 반영한 주제

- 4주차: React의 역할, JSX, 컴포넌트로 UI 분리
- 5주차: Props, `useState`, 배열/객체 상태 업데이트
- 6주차: 리렌더링, state snapshot, `React.memo`
- 7주차: `useEffect`, dependency array, cleanup, stale closure
- 8주차: 좋은 코드, 이름 짓기, 로직 분리, 응집도/결합도

## 실행

```bash
npm install
npm run dev
```

## 실습 방식

앱을 실행하면 문제 목록이 보인다. 각 문제 파일 안의 `TODO`를 채우면서 풀면 된다.

## 문제 목록

1. `W4ProfileCards`
   - `map`과 props를 이용해 카드 UI를 반복 렌더링한다.
   - 표시 여부를 조건부 렌더링으로 처리한다.
2. `W5ScheduleVote`
   - 배열/객체를 state로 관리한다.
   - 불변성을 지키며 투표 수를 갱신한다.
3. `W6RenderScope`
   - 어느 컴포넌트가 리렌더링되는지 확인한다.
   - `React.memo`를 적용해 불필요한 리렌더링을 줄인다.
4. `W7SearchEffect`
   - 검색어 변경 시 요청을 보내는 effect를 작성한다.
   - cleanup으로 오래된 요청 결과를 무시한다.
5. `W8RefactorMission`
   - 복잡한 컴포넌트를 읽기 쉬운 구조로 분리한다.
   - 이름, 조건문, 파생 값, 책임 분리를 개선한다.

## 추천 순서

문제를 순서대로 풀면 PDF 흐름과 거의 같다. 각 파일 상단의 주석에 완료 조건이 적혀 있다.
