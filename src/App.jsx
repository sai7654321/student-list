import { useState, useMemo } from "react";
import "./index.css";

const STUDENTS = Array.from({ length: 105 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
}));

const PAGE_SIZE = 10;

export default function App() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(STUDENTS.length / PAGE_SIZE);

  const currentStudents = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return STUDENTS.slice(start, start + PAGE_SIZE);
  }, [page]);

  const goToPage = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  };

  return (
    <div className="app">
      <h2>Student List</h2>

      <p className="page-info">
        Page <b>{page}</b> of <b>{totalPages}</b>
      </p>

      <ul className="student-list">
        {currentStudents.map((stu) => (
          <li key={stu.id}>
            {stu.id}. {stu.name}
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button onClick={() => goToPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => goToPage(p)}
            className={p === page ? "active-page" : ""}
          >
            {p}
          </button>
        ))}

        <button onClick={() => goToPage(page + 1)} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
