const BOOKS = [
  "React Explained",
  "TypeScript Handbook",
  "Learning Effects",
  "Clean Components",
  "Memo and Rendering",
  "UI Patterns with React",
];

export function searchBooks(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const normalized = query.trim().toLowerCase();
    const delay = 500 + Math.random() * 700;

    window.setTimeout(() => {
      if (!normalized) {
        resolve([]);
        return;
      }

      const result = BOOKS.filter((book) => book.toLowerCase().includes(normalized));
      resolve(result);
    }, delay);
  });
}
