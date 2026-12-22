
function ReadingHistory() {
  return (
    <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-section-title font-bold text-text-primary">
          Reading History
        </h2>

        <p className="mt-1 text-sm text-text-secondary">
          View your recent blood glucose readings.
        </p>
      </div>

      <div className="py-10 text-center">
        <div className="mb-3 text-4xl">🩸</div>

        <h3 className="font-semibold text-text-primary">
          No readings yet
        </h3>

        <p className="mt-2 text-sm text-text-secondary">
          Add your first glucose reading to start tracking.
        </p>
      </div>

    </div>
  );
}

export default ReadingHistory;
