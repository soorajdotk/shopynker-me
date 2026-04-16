import ToggleSwitch from "../../pages/User/ToggleSwitch";

type PropsType = {
    title: string;
    description: string;
    isOn: boolean;
    onToggle: () => void;
};

function EditNotificationCard({ title, description, isOn, onToggle }: PropsType) {
    return (
        <div className="flex items-center justify-between p-2 rounded-md">
            <div className="flex flex-col w-full">
                <span className="font-semibold text-md">{title}</span>
                <span className="text-[#272727] text-[11px]">{description}</span>
            </div>
            <ToggleSwitch isOn={isOn} onToggle={onToggle} />
        </div>
    );
}

export default EditNotificationCard;
