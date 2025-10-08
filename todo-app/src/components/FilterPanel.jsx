import { useMemo } from "react";
import "./FilterPanel.css";
import Category from "./CategoryList";
import FilterList from "./FilterList";

const filterItems = [
    {
        id: "all",
        label: "All",
        iconPath: "/inbox.png",
    },
    {
        id: "important",
        label: "Important",
        iconPath: "/flag.png",
    },
    {
        id: "completed",
        label: "Completed",
        iconPath: "/check.png",
    },
    {
        id: "deleted",
        label: "Deleted",
        iconPath: "/delete.png",
    },
];

function FilterPanel({ selectedFilterId, onSelectFilter, todoList, searchText, onSearchText }) {
    const countByFilterType = useMemo(() => {
        return todoList.reduce(
            (acc, item) => {
                return {
                    ...acc,
                    important: item.isImportant ? acc.important + 1 : acc.important,
                    completed: item.isCompleted ? acc.completed + 1 : acc.completed,
                    deleted: item.isDeleted ? acc.deleted + 1 : acc.deleted,
                };
            },
            {
                all: todoList.length,
                important: 0,
                completed: 0,
                deleted: 0,
            }
        );
    }, [todoList]);

    return (
        <div className="filter-panel">
            <input
                type="text"
                name="search-todo"
                className="filter-text"
                placeholder="Search"
                value={searchText}
                onChange={(e) => onSearchText(e.target.value)}
            />
            <FilterList
                filterItems={filterItems}
                selectedFilterId={selectedFilterId}
                onSelectFilter={onSelectFilter}
                countByFilterType={countByFilterType}
            />

            <Category todoList={todoList} />
        </div>
    );
}

export default FilterPanel;
