import { useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";

function App() {
    const [todoList, setTodoList] = useState([
        { id: 1, name: "Đi học thêm", isImportant: false, isCompleted: true },
        { id: 2, name: "Đi học võ", isImportant: true, isCompleted: false },
        { id: 3, name: "Đi ngủ", isImportant: false, isCompleted: false },
    ]);

    function handleCompleteCheckbox(id) {
        setTodoList((todoList) =>
            todoList.map((todo) =>
                todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
            )
        );
    }

    const [inputValue, setInputValue] = useState();

    const todos = todoList.map((todo) => {
        return (
            <TodoItem
                key={todo.id}
                id={todo.id}
                name={todo.name}
                isImportant={todo.isImportant}
                isCompleted={todo.isCompleted}
                onCompleteCheckbox={handleCompleteCheckbox}
            />
        );
    });

    return (
        <div className="container">
            <input
                value={inputValue}
                type="text"
                name="add-new -task"
                placeholder="Add new task"
                className="task-input"
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        setTodoList((t) => [
                            ...t,
                            {
                                name: inputValue,
                                id: crypto.randomUUID(),
                                isImportant: false,
                                isCompleted: false,
                            },
                        ]);

                        setInputValue("");
                    }
                }}
            />
            <div>{todos}</div>
        </div>
    );
}

export default App;
