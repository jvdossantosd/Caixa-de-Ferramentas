export function Marca({ pequena = false }: { pequena?: boolean }) {
  return <span className={`brand-mark${pequena ? ' brand-mark-small' : ''}`} aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><path d="M15 3h18l11 10v18L33 45H15L4 31V13L15 3Z"/><path d="M19 12h10l3 5 6 3v9l-6 3-3 5H19l-3-5-6-3v-9l6-3 3-5Z"/><circle cx="24" cy="24.5" r="4"/></svg></span>;
}
