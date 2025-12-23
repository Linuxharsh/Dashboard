import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Settings,
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  BarChart3,
  Video,
} from "lucide-react";

function MenuItem({ icon, text, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer
        ${
          active
            ? "bg-green-100 text-green-600"
            : "text-gray-600 hover:bg-gray-100"
        }`}
    >
      {icon}
      <span className="text-lg font-medium">{text}</span>
    </div>
  );
}

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r px-6 py-6 flex flex-col">
      {/* Logo */}
      <img src="/Rectangle 1.png" alt="Logo" className="w-40 mb-10" />

      {/* User Profile */}
      <div className="w-[222px] h-[47px] top-[15px] border flex items-center gap-3 p-[15px] rounded-xl bg-gray-50 mb-6">
        <img src="https://i.pravatar.cc/44" alt="user" className="w-10 h-10 rounded-full" />
        <div className="text-sm">
          <p className="font-semibold text-gray-800">Eliza chris</p>
          <p className="text-gray-500 text-xs">elizachris@gmail.com</p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex flex-col space-y-3">
        <MenuItem
          icon={<LayoutDashboard size={18} />}
          text="Dashboard"
          active
        />
        <MenuItem icon={<BookOpen size={18} />} text="My Courses" />
        <MenuItem
          icon={<MessageSquare size={18} />}
          text="Discussion & Doubt Room"
        />
        <MenuItem icon={<BarChart3 size={18} />} text="Analytics" />
        <MenuItem icon={<Settings size={18} />} text="Settings" />
        <MenuItem icon={<Video size={18} />} text="Watched Videos" />
      </div>
    </div>
  );
}
