import './Pagination.css';

export default function Pagination({ currentPage, total, pageSize, onChange, onSizeChange, sizeOptions }) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages === 0) return null;

  const getPageNumbers = () => {
    const pages = [];
    const delta = 2;
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);
    return pages;
  };

  return (
    <div className="pagination">
      <div className="pagination__info">
        <span>
          {Math.min((currentPage - 1) * pageSize + 1, total)}–{Math.min(currentPage * pageSize, total)} of {total}
        </span>
        <label className="pagination__size-label">
          Rows:
          <select
            className="pagination__size-select"
            value={pageSize}
            onChange={e => onSizeChange(Number(e.target.value))}
          >
            {sizeOptions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <div className="pagination__pages">
        <button
          className="pagination__btn"
          onClick={() => onChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>
        {getPageNumbers().map((page, i) =>
          page === '...'
            ? <span key={`ellipsis-${i}`} className="pagination__ellipsis">…</span>
            : (
              <button
                key={page}
                className={`pagination__btn ${currentPage === page ? 'pagination__btn--active' : ''}`}
                onClick={() => onChange(page)}
              >
                {page}
              </button>
            )
        )}
        <button
          className="pagination__btn"
          onClick={() => onChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
      </div>
    </div>
  );
}
