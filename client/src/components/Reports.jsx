
function Reports() {
  return (
    <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-section-title font-bold text-text-primary">
          Glucose Reports
        </h2>

        <p className="mt-1 text-sm text-text-secondary">
          View your blood glucose statistics.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <button className="rounded-button bg-primary px-4 py-2 text-sm font-medium text-white">
          Daily
        </button>

        <button className="rounded-button bg-background px-4 py-2 text-sm font-medium text-text-secondary">
          Month to Date
        </button>

        <button className="rounded-button bg-background px-4 py-2 text-sm font-medium text-text-secondary">
          Previous Month
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {[
          { title: 'Highest Reading', value: '—' },
          { title: 'Lowest Reading', value: '—' },
          { title: 'Average Reading', value: '—' },
          { title: 'Total Readings', value: '0' },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-card border border-border bg-background p-4"
          >
            <p className="text-sm text-text-secondary">
              {item.title}
            </p>

            <h3 className="mt-3 text-2xl font-bold text-text-primary">
              {item.value}
            </h3>

            {item.title !== 'Total Readings' && (
              <p className="mt-1 text-xs text-text-secondary">
                mg/dL
              </p>
            )}
          </div>
        ))}

      </div>

    </div>
  );
}

export default Reports;
