import { useMemo } from "react";
import { categoryItems } from "../constants/categoryItems";
import { useAppContext } from "../context/AppProvider";
import CategoryItem from "./CategoryItem";
import "./CategoryList.css";

function CategoryList({ todoList }) {
    const { setSelectedCategoryId } = useAppContext();

    function handleSelectedCategory(categoryId) {
        setSelectedCategoryId(categoryId);
    }

    const countByCategories = useMemo(() => {
        return todoList.reduce(
            (acc, { category }) => {
                if (acc[category] !== undefined) acc[category] += 1;
                return acc;
            },
            {
                personal: 0,
                company: 0,
                travel: 0,
                idea: 0,
            }
        );
    }, [todoList]);

    return (
        <div>
            <p style={{ padding: 12, fontSize: 20, fontWeight: 500 }}>Categories</p>
            <div>
                {categoryItems.map(({ id, label }) => {
                    return (
                        <CategoryItem
                            key={id}
                            id={id}
                            label={label}
                            onSelectedCategory={() => handleSelectedCategory(id)}
                            categoryQuantity={countByCategories[id]}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default CategoryList;
