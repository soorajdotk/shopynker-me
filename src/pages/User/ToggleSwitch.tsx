
import { useState } from "react";

function ToggleSwitch() {
    const [isOn, setIsOn] = useState(false);

    const toggleSwitch = () => setIsOn(prev => !prev);

    return (
        <div
            className={`flex items-center rounded-full h-6 w-12 p-0.5 cursor-pointer transition-colors ${
                isOn ? "bg-green-500" : "bg-gray-400"
            }`}
            onClick={toggleSwitch}
        >
            <div
                className={`bg-white rounded-full h-5 w-5 transition-all duration-300 ${
                    isOn ? "ml-auto" : ""
                }`}
            />
        </div>
    );
}

export default ToggleSwitch;
