function TodoItem(props) {
    const { id, name } = props;

    return (
        <div
            className="todo-item"
            onClick={() => props.onShowSidebar(id)}
            style={{ backgroundColor: props.highlightItemId === id ? "#ccc" : "" }}
        >
            <div style={{ display: "flex", gap: 6 }}>
                <input
                    type="checkbox"
                    name={name}
                    id={id}
                    onClick={(e) => e.stopPropagation()}
                    checked={props.isCompleted}
                    onChange={() => props.onCompleteCheckbox(id)}
                />
                <label className="todo-item-text">{name}</label>
            </div>
            {props.isImportant && <span>⭐</span>}
        </div>
    );
}

export default TodoItem;
