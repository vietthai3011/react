import { createContext, useContext, useState } from "react";

const AppContext = createContext({});

function AppProvider({ children }) {
    const [selectedCategoryId, setSelectedCategoryId] = useState();

    const value = { selectedCategoryId, setSelectedCategoryId };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function useAppContext() {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("Không có App context");
    }

    return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { AppProvider, useAppContext };
