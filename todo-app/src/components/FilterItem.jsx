function FilterItem({ filterItem, selectedFilterId, onSelect, countByFilterType }) {
    const { id, label, iconPath } = filterItem;

    return (
        <div
            className={`filter-item ${selectedFilterId === id ? "selected" : ""}`}
            onClick={onSelect}
        >
            <div className="filter-name">
                <img src={iconPath} alt="" />
                <p>{label}</p>
            </div>
            <p>{countByFilterType[id]}</p>
        </div>
    );
}

export default FilterItem;
