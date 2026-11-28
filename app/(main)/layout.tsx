"use client"
import styles from "./mainLayout.module.scss";
import { useTheme } from "@/context/theme";
import { store } from "@/redux";
import { ChildrenType } from "@/types";
import { Provider } from "react-redux";

const MainLayout = ({children}:ChildrenType) => {
    const { theme } = useTheme();

    return <Provider store={store}>
        <div className={theme === "light" ? styles.lightTheme : styles.darkTheme}>
            {children}
        </div>
    </Provider>
};

export default MainLayout;