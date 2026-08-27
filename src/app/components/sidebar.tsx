import {
  MenuIcon,
  User,
  LayoutDashboardIcon,
  ClipboardClockIcon,
  WalletIcon,
  PillIcon,
  BookOpenCheckIcon,
  FolderKanbanIcon,
  SettingsIcon,
  LogOutIcon,
  HeartHandshakeIcon,
  FolderPenIcon,
} from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="bg-gray-800 p-7 min-h-screen w-64 shrink-0 flex flex-col justify-between">
      <div>
        <div className="flex flex-col">
          <img className="w-20 h-20" src="/rsgm.png" alt="Logo" />   
          <div className="text-xl font-semibold text-white flex items-center justify-between mt-2">
            <span>Dashboard Panel</span>
            <MenuIcon className="text-white cursor-pointer" />
          </div>
        </div>
        
        <div className="w-full mt-10 flex flex-col space-y-7">
          <Link className="flex gap-4 items-center text-white hover:text-amber-400 transition" href={"/admin/dashboard"}>
            <LayoutDashboardIcon size={20} />
            <span>Dashboard</span>
          </Link>
          <Link className="flex gap-4 items-center text-white hover:text-amber-400 transition" href={"/admin/dashboard/pasien"}>
            <User size={20} />
            <span>Pasien</span>
          </Link>
          <Link className="flex gap-4 items-center text-white hover:text-amber-400 transition" href={"/admin/dashboard/pelayanan"}>
            <HeartHandshakeIcon size={20} />
            <span>Pelayanan</span>
          </Link>
          <Link className="flex gap-4 items-center text-white hover:text-amber-400 transition" href={"/admin/dashboard/rekamMedis"}>
            <FolderPenIcon size={20} />
            <span>Rekam Medis</span>
          </Link>
          <Link href={"/admin/dashboard/appointment"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <ClipboardClockIcon size={20} />
            <span>Appointment</span>
          </Link>
          <Link href={"/admin/dashboard/keuangan"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <WalletIcon size={20} />
            <span>Keuangan</span>
          </Link>
          <Link href={"/admin/dashboard/farmasi"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <PillIcon size={20} />
            <span>Farmasi</span>
          </Link>
          <Link href={"/admin/dashboard/laporan"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <BookOpenCheckIcon size={20} />
            <span>Laporan</span>
          </Link>
          <Link href={"/admin/dashboard/management"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <FolderKanbanIcon size={20} />
            <span>Management</span>
          </Link>
          <Link href={"/admin/dashboard/setelan"} className="flex gap-4 items-center text-white hover:text-amber-400 transition">
            <SettingsIcon size={20} />
            <span>Setelan</span>
          </Link>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-600 mt-6">
        <Link href={"/logout"} className="text-white flex gap-4 items-center hover:text-red-400 transition">
          <LogOutIcon size={20} />
          <span>Keluar</span>
        </Link>
      </div>
    </div>
  );
}