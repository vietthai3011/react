import { useState } from "react";
import "../components/Sidebar.css";
import { categoryItems } from "../constants/categoryItems";
function Sidebar(props) {
    const { todoItem } = props;
    console.log(todoItem);

    const [name, setName] = useState(todoItem.name);
    const [isImportant, setIsImportant] = useState(todoItem.isImportant);
    const [isCompleted, setIsCompleted] = useState(todoItem.isCompleted);
    const [selectedCategory, setSelectedCategory] = useState(todoItem.category);

    console.log(selectedCategory);

    return (
        <div className="sidebar">
            <form>
                <div className="sb-form-field">
                    <label htmlFor="sb-name">Todo name</label>
                    <input
                        type="text"
                        id="sb-name"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="sb-form-field">
                    <label htmlFor="sb-importance">Is important</label>
                    <input
                        type="checkbox"
                        id="sb-importance"
                        name="isImportance"
                        checked={isImportant}
                        onChange={() => setIsImportant((isImportancePrev) => !isImportancePrev)}
                    />
                </div>

                <div className="sb-form-field">
                    <label htmlFor="sb-completed">Is completed</label>
                    <input
                        type="checkbox"
                        id="sb-completed"
                        name="isCompleted"
                        checked={isCompleted}
                        onChange={() => setIsCompleted((isCompletedPrev) => !isCompletedPrev)}
                    />
                </div>

                <div style={{ marginTop: 15 }}>
                    <p>Category</p>
                    <select
                        name="category"
                        id="category"
                        style={{ marginTop: 4 }}
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="" disabled hidden>
                            Category
                        </option>

                        {categoryItems.map(({ id, label }) => {
                            return (
                                <option key={id} value={id} label={label}>
                                    {label}
                                </option>
                            );
                        })}
                    </select>
                </div>
            </form>

            <div className="sb-footer">
                <button
                    onClick={() => {
                        props.onUpdateTodoItem({
                            id: todoItem.id,
                            name,
                            isImportant,
                            isCompleted,
                            category: selectedCategory,
                        });

                        props.onCloseSidebar();
                    }}
                >
                    save
                </button>
                <button onClick={props.onCloseSidebar}>cancel</button>
            </div>
        </div>
    );
}

export default Sidebar;
