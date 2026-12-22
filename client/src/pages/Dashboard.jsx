import GlucoseForm from "../components/GlucoseForm";
import Card from "../components/Card";
import ReadingHistory from "../components/ReadingHistory";
import Reports from "../components/Reports";

function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-50">

            {/* Header */}
            <header className="bg-white border-b border-slate-200 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">

                    <h1 className="text-2xl font-bold text-violet-600">
                        Sweety
                    </h1>

                    <button className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700">
                        Logout
                    </button>

                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Blood Glucose Dashboard
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Track and monitor your daily blood glucose readings.
                    </p>
                </div>

                {/* Summary Cards */}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <Card
                        title="Today's Readings"
                        value="0"
                    />

                    <Card
                        title="Today's Average"
                        value="—"
                        description="mg/dL"
                    />

                    <Card
                        title="Highest Reading"
                        value="—"
                        description="mg/dL"
                    />
                </div>

                <GlucoseForm />
                <ReadingHistory />
                <Reports />
            </main>
        </div>
    );
}

export default Dashboard;