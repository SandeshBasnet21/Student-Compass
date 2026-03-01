import { User, Lock, Bell, Globe } from "lucide-react";
import SettingsItem from "../ui/SettingItems";

export default function Settings() {
  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Manage your account preferences</p>
      </div>

      {/* Settings List */}
      <div className="space-y-4">
        <SettingsItem
          icon={<User size={20} />}
          title="Account Settings"
          description="Update your personal information and profile details"
        />

        <SettingsItem
          icon={<Lock size={20} />}
          title="Security"
          description="Change password and manage two-factor authentication"
        />

        <SettingsItem
          icon={<Bell size={20} />}
          title="Notification Preferences"
          description="Choose what notifications you'd like to receive"
        />

        <SettingsItem
          icon={<Globe size={20} />}
          title="Language & Region"
          description="Set your preferred language and timezone"
        />
      </div>
    </div>
  );
}
