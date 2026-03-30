export interface Member {
  id: number;
  name: string;
  role: string;
  location: string;
  isActive: boolean;
}

export interface SessionVote {
  id: number;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  votes: number;
  isOpen: boolean;
}

export const members: Member[] = [
  { id: 1, name: "Mina", role: "Frontend", location: "Seoul", isActive: true },
  { id: 2, name: "Joon", role: "Backend", location: "Busan", isActive: false },
  { id: 3, name: "Ari", role: "Designer", location: "Incheon", isActive: true },
];

export const initialVotes: SessionVote[] = [
  { id: 1, title: "React 렌더링", difficulty: "beginner", votes: 2, isOpen: true },
  { id: 2, title: "State 스냅샷", difficulty: "intermediate", votes: 5, isOpen: true },
  { id: 3, title: "Effect cleanup", difficulty: "advanced", votes: 1, isOpen: false },
];
