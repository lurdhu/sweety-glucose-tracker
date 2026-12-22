import Button from "./Button";
import Input from "./Input";

function GlucoseForm() {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mt-8">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
                Add Glucose Reading
            </h2>


            <form className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <Input
                    label="Reading Date"
                    name="readingDate"
                    type="date"
                    required
                />

                <div>
                    <label
                        htmlFor="timeSlot"
                        className="mb-2 block text-sm font-medium text-text-primary"
                    >
                        Time Slot
                    </label>

                    <select
                        id="timeSlot"
                        name="timeSlot"
                        required
                        className="w-full rounded-button border border-border bg-surface px-4 py-3 text-body text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                        <option value="">Select time slot</option>
                        <option value="morning_fasting">Morning fasting</option>
                        <option value="after_breakfast">After breakfast</option>
                        <option value="after_lunch">After lunch</option>
                        <option value="after_dinner">After dinner</option>
                    </select>
                </div>

                <Input
                    label="Glucose Level (mg/dL)"
                    name="glucoseLevel"
                    type="number"
                    placeholder="Enter reading (40–600)"
                    required
                />

                <div className="flex items-end">
                    <Button type="submit">
                        Add Reading
                    </Button>
                </div>

            </form>

        </div>
    );
}

export default GlucoseForm;