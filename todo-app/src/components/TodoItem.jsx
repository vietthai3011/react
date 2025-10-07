function TodoItem(props) {
    const { id, name } = props;

    return (
        <div className="todo-item">
            <div style={{ display: "flex", gap: 6 }}>
                <input
                    type="checkbox"
                    name={name}
                    id={id}
                    checked={props.isCompleted}
                    onChange={() => props.onCompleteCheckbox(id)}
                />
                <label htmlFor={id} className="todo-item-text">
                    {name}
                </label>
            </div>
            {props.isImportant && <span>⭐</span>}
        </div>
    );
}

export default TodoItem;
