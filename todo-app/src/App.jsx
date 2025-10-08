import { useMemo, useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";
import Sidebar from "./components/Sidebar";
import FilterPanel from "./components/FilterPanel";
import { useAppContext } from "./context/AppProvider";

function App() {
    const [todoList, setTodoList] = useState([
        {
            id: 1,
            name: "Đi học thêm",
            isImportant: true,
            isCompleted: true,
            isDeleted: false,
            category: "personal",
        },
        {
            id: 2,
            name: "Đi học võ",
            isImportant: true,
            isCompleted: false,
            isDeleted: true,
            category: "company",
        },
        {
            id: 3,
            name: "Đi ngủ",
            isImportant: false,
            isCompleted: true,
            isDeleted: true,
            category: "idea",
        },
    ]);

    const { selectedCategoryId } = useAppContext();

    const [activeTodoItemId, setActiveTodoItemId] = useState();
    const [showSidebar, setShowSidebar] = useState(false);
    const [selectedFilterId, setSelectedFilterId] = useState("all");
    const [searchText, setSearchText] = useState("");

    const activeTodoItem = todoList.find((todo) => todo.id === activeTodoItemId);

    function handleCompleteCheckbox(id) {
        setTodoList((todoListPrev) =>
            todoListPrev.map((todo) =>
                todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
            )
        );
    }

    function handleShowSidebar(todoId) {
        setShowSidebar(true);
        setActiveTodoItemId(todoId);
    }

    function handleCloseSidebar() {
        setShowSidebar(false);
        setActiveTodoItemId(undefined);
    }

    function handleUpdateTodoItem(newTodo) {
        setTodoList((todoListPrev) =>
            todoListPrev.map((todo) => (todo.id === newTodo.id ? { ...todo, ...newTodo } : todo))
        );
    }

    function handleSelectFilter(id) {
        console.log("selected:", id);
        setSelectedFilterId(id);
    }

    function handleSearchText(value) {
        setSearchText(value);
    }

    const [inputValue, setInputValue] = useState("");

    const filterTodo = useMemo(() => {
        return todoList.filter((todo) => {
            console.log(todo.category, selectedCategoryId);

            if (!todo.name.includes(searchText)) {
                return false;
            }

            if (selectedCategoryId && todo.category !== selectedCategoryId) {
                return false;
            }

            return (
                {
                    all: true,
                    important: todo.isImportant,
                    completed: todo.isCompleted,
                    deleted: todo.isDeleted,
                }[selectedFilterId] ?? true
            );
        });
    }, [selectedFilterId, todoList, searchText, selectedCategoryId]);

    const todos = filterTodo.map((todo) => {
        return (
            <TodoItem
                key={todo.id}
                id={todo.id}
                name={todo.name}
                isImportant={todo.isImportant}
                isCompleted={todo.isCompleted}
                onCompleteCheckbox={handleCompleteCheckbox}
                onShowSidebar={handleShowSidebar}
                activeTodoItemId={activeTodoItemId}
            />
        );
    });

    return (
        <div className="container">
            <FilterPanel
                selectedFilterId={selectedFilterId}
                onSelectFilter={handleSelectFilter}
                todoList={todoList}
                searchText={searchText}
                onSearchText={handleSearchText}
            />
            <div className="main-content">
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
                                    isDeleted: false,
                                    category: "personal",
                                },
                            ]);

                            setInputValue("");
                        }
                    }}
                />
                <div>{todos}</div>
                {showSidebar && (
                    <Sidebar
                        key={activeTodoItemId}
                        onCloseSidebar={handleCloseSidebar}
                        todoItem={activeTodoItem}
                        onUpdateTodoItem={handleUpdateTodoItem}
                    />
                )}
            </div>
        </div>
    );
}

export default App;
