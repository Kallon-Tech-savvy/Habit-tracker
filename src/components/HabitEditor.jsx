import { useState } from "react";
import { ICONS, CATEGORIES, PRIORITIES, FREQUENCIES } from "../utils/icons";
import { X } from "lucide-react";

export default function HabitEditor({
    initialData,
    onSave,
    onCancel,
    isNew = false,
}) {
    const [formData, setFormData] = useState(() => ({
        name: initialData?.name || "",
        category: initialData?.category || "health",
        icon: initialData?.icon || CATEGORIES.find(c => c.id === (initialData?.category || "health"))?.icon || "activity",
        frequency: initialData?.frequency || "daily",
        priority: initialData?.priority || "medium",
    }));

    const isValid = formData.name.trim().length > 0;

    function handleSubmit(e) {
        e.preventDefault();
        if (!isValid) return;
        onSave(formData);
    }

    // Update icon when category changes (if user hasn't manually picked a different one, optional logic, keeping simple for now)
    function handleCategoryChange(catId) {
        const cat = CATEGORIES.find((c) => c.id === catId);
        setFormData((prev) => ({
            ...prev,
            category: catId,
            icon: cat ? cat.icon : prev.icon, // Auto-switch icon to category default
        }));
    }

    return (
        <div className="habit-editor-overlay">
            <div className="habit-editor-modal">
                <div className="habit-editor-header">
                    <h2>{isNew ? "New Habit" : "Edit Habit"}</h2>
                    <button className="btn-close" onClick={onCancel}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="habit-editor-form">
                    {/* Name */}
                    <div className="form-group">
                        <label>Habit Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="e.g. Morning Jog"
                            autoFocus
                            className="editor-input"
                        />
                    </div>

                    {/* Category */}
                    <div className="form-group">
                        <label>Category</label>
                        <div className="chip-grid">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className={`chip ${formData.category === cat.id ? "active" : ""
                                        }`}
                                    onClick={() => handleCategoryChange(cat.id)}
                                    style={{
                                        "--chip-color": cat.color,
                                    }}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Icon Picker */}
                    <div className="form-group">
                        <label>Icon</label>
                        <div className="icon-grid">
                            {Object.keys(ICONS).map((iconKey) => {
                                const IconComp = ICONS[iconKey];
                                return (
                                    <button
                                        key={iconKey}
                                        type="button"
                                        className={`icon-btn ${formData.icon === iconKey ? "active" : ""
                                            }`}
                                        onClick={() =>
                                            setFormData({ ...formData, icon: iconKey })
                                        }
                                    >
                                        <IconComp size={18} />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="form-row">
                        {/* Frequency */}
                        <div className="form-group">
                            <label>Frequency</label>
                            <select
                                value={formData.frequency}
                                onChange={(e) =>
                                    setFormData({ ...formData, frequency: e.target.value })
                                }
                                className="editor-select"
                            >
                                {FREQUENCIES.map((f) => (
                                    <option key={f.id} value={f.id}>
                                        {f.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Priority */}
                        <div className="form-group">
                            <label>Priority</label>
                            <div className="priority-toggle">
                                {PRIORITIES.map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        className={`priority-btn ${formData.priority === p.id ? "active" : ""
                                            }`}
                                        onClick={() =>
                                            setFormData({ ...formData, priority: p.id })
                                        }
                                        style={{ "--p-color": p.color }}
                                    >
                                        {p.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="habit-editor-actions">
                        <button type="button" onClick={onCancel} className="btn-cancel">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!isValid}
                            className="btn-save-habit"
                        >
                            {isNew ? "Create Habit" : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
