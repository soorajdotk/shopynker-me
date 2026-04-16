import { Settings as SettingsIcon, Bell, Shield, Database, Mail } from "lucide-react";

const Settings = () => {
  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-medium">Settings</h1>
        <p className="text-sm text-gray-500">
          Manage your platform settings and configurations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* General Settings */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">General Settings</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Configure general platform settings
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>Platform Name</span>
              <span className="text-gray-500">Shopynker</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>Timezone</span>
              <span className="text-gray-500">Asia/Kolkata</span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span>Language</span>
              <span className="text-gray-500">English</span>
            </li>
          </ul>
        </div>

        {/* Notification Settings */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Manage notification preferences
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>Email Notifications</span>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>SMS Notifications</span>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </li>
            <li className="flex justify-between items-center py-2">
              <span>Push Notifications</span>
              <input type="checkbox" className="w-4 h-4" />
            </li>
          </ul>
        </div>

        {/* Security Settings */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">Security</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Security and authentication settings
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>Two-Factor Authentication</span>
              <span className="text-green-600">Enabled</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>Session Timeout</span>
              <span className="text-gray-500">1 hour</span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span>Password Policy</span>
              <span className="text-gray-500">Strong</span>
            </li>
          </ul>
        </div>

        {/* Database Settings */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">Database</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Database and backup settings
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>Auto Backup</span>
              <span className="text-green-600">Daily</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>Last Backup</span>
              <span className="text-gray-500">2 hours ago</span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span>Database Size</span>
              <span className="text-gray-500">2.4 GB</span>
            </li>
          </ul>
        </div>

        {/* Email Configuration */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">Email Configuration</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            SMTP and email settings
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>SMTP Host</span>
              <span className="text-gray-500">smtp.gmail.com</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>SMTP Port</span>
              <span className="text-gray-500">465</span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span>From Email</span>
              <span className="text-gray-500">no-reply@shopynker.com</span>
            </li>
          </ul>
        </div>

        {/* Payment Gateway */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon className="w-6 h-6 text-[#2563EB]" />
            <h2 className="text-xl font-semibold">Payment Gateway</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Razorpay configuration
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between items-center py-2 border-b">
              <span>Gateway</span>
              <span className="text-gray-500">Razorpay</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b">
              <span>Mode</span>
              <span className="text-yellow-600">Test</span>
            </li>
            <li className="flex justify-between items-center py-2">
              <span>Status</span>
              <span className="text-green-600">Active</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end mt-4">
        <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          Reset to Default
        </button>
        <button className="px-6 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1e40af]">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;
