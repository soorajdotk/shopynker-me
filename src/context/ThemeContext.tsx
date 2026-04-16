import React, { createContext, useContext, useState, useEffect } from "react";

export interface ThemeSettings {
    layout: string;
    primaryColor: string;
    cardStyle: string;
    font: string;
}

interface ThemeContextType {
    theme: ThemeSettings;
    setTheme: (theme: ThemeSettings) => void;
}

export const defaultTheme: ThemeSettings = {
    layout: "modern",
    primaryColor: "#3064E8",
    cardStyle: "rounded",
    font: "poppins",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode; shopId?: string }> = ({ children, shopId }) => {
    const [theme, setThemeState] = useState<ThemeSettings>(defaultTheme);

    useEffect(() => {
        const storageKey = shopId ? `shopTheme_${shopId}` : "shopTheme";
        try {
            const storedTheme = localStorage.getItem(storageKey);
            if (storedTheme) {
                setThemeState(JSON.parse(storedTheme));
            } else if (!shopId) {
                // Fallback check if rendering without shopId but a generic theme exists
                const genericTheme = localStorage.getItem("shopTheme");
                if (genericTheme) {
                    setThemeState(JSON.parse(genericTheme));
                }
            }
        } catch (e) {
            console.error("Failed to parse theme from local storage", e);
        }
    }, [shopId]);

    const setTheme = (newTheme: ThemeSettings) => {
        setThemeState(newTheme);
        const storageKey = shopId ? `shopTheme_${shopId}` : "shopTheme";
        localStorage.setItem(storageKey, JSON.stringify(newTheme));
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        return { theme: defaultTheme, setTheme: () => { } };
    }
    return context;
};
