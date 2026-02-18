import { NotebookPen } from "lucide-react";

export default function EmptyState({ onCreate }) {
    return (
        <div className="empty-state">
            <div className="empty-icon-wrapper">
                <NotebookPen size={64} strokeWidth={1.5} />
            </div>
            <h3>Start Your Journey</h3>
            <p>Small habits lead to big changes. Create your first habit to begin tracking your progress.</p>
            <button onClick={onCreate} className="btn-empty-cta">
                Create First Habit
            </button>
        </div>
    );
}
