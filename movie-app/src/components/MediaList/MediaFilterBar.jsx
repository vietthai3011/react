function MediaFilterBar({ selectedFilterId, onSelect, tabs }) {
    const isLast = tabs.length - 1;

    console.log(tabs);

    return (
        <ul className="flex items-center overflow-hidden rounded-md border-2 border-slate-400">
            {tabs.map((item, index) => (
                <li
                    key={item.id}
                    className={`cursor-pointer px-6 py-1 ${
                        index === isLast ? "" : "border-r-2"
                    } ${selectedFilterId === item.id ? "bg-white text-black" : ""}`}
                    onClick={() => onSelect(item.id)}
                >
                    {item.name}
                </li>
            ))}
        </ul>
    );
}
export default MediaFilterBar;
