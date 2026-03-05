import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import EditNotificationCard from "../../components/Items Cards/EditNotificationCard";


const EditNotification = () => {
  const Navigate = useNavigate();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [productRemindersEnabled, setProductRemindersEnabled] = useState(true);
  const [offersEnabled, setOffersEnabled] = useState(true);

  const handleSave = () => {
    toast.success("Notification preferences saved successfully!");
  };
  return (
    <section className="px-5 py-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={() => Navigate('/profile')} className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />

        <h2 className="text-xl font-semibold">Edit Notification</h2>
      </div>

      <div className=" flex flex-col gap-3 border-1 p-5 border-[#e6e6e6] rounded-2xl">
        <EditNotificationCard
          title="Push Notifications"
          description="Enable all notifications"
          isOn={pushEnabled}
          onToggle={() => setPushEnabled(!pushEnabled)}
        />
        <EditNotificationCard
          title="New product Reminders"
          description="Get reminded about upcoming products"
          isOn={productRemindersEnabled}
          onToggle={() => setProductRemindersEnabled(!productRemindersEnabled)}
        />
        <EditNotificationCard
          title="New offers"
          description="Get notified about new shop and offers"
          isOn={offersEnabled}
          onToggle={() => setOffersEnabled(!offersEnabled)}
        />
      </div>

      <div className="px-3 absolute bottom-0 left-0 w-screen pb-5">
        <button
          onClick={handleSave}
          className="bg-black text-white p-3 rounded-3xl w-full hover:bg-[#000000e1]"
        >
          Save
        </button>
      </div>

    </section>
  );
};

export default EditNotification;
