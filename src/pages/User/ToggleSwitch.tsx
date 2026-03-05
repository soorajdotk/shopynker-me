
import { useState } from "react";

interface ToggleSwitchProps {
    isOn: boolean;
    onToggle: () => void;
}

function ToggleSwitch({ isOn, onToggle }: ToggleSwitchProps) {
    return (
        <div
            className={`flex items-center rounded-full h-6 w-12 p-0.5 cursor-pointer transition-colors ${isOn ? "bg-green-500" : "bg-gray-400"
                }`}
            onClick={onToggle}
        >
            <div
                className={`bg-white rounded-full h-5 w-5 transition-all duration-300 ${isOn ? "ml-auto" : ""
                    }`}
            />
        </div>
    );
}

export default ToggleSwitch;
