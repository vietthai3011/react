import FilterItem from "./FilterItem";

function FilterList({ filterItems, selectedFilterId, onSelectFilter, countByFilterType }) {
    return (
        <div className="filter-container">
            {filterItems.map((item) => (
                <FilterItem
                    key={item.id}
                    filterItem={item}
                    selectedFilterId={selectedFilterId}
                    onSelect={() => onSelectFilter(item.id)}
                    countByFilterType={countByFilterType}
                />
            ))}
        </div>
    );
}

export default FilterList;
