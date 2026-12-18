export function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty-state" role="status">
      {/* Exclamation-circle: bar at top, filled dot at bottom */}
      <svg className="empty-state__icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="7.5" x2="12" y2="13.5" />
        <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      <p className="empty-state__text">{message}</p>
    </div>
  );
}
