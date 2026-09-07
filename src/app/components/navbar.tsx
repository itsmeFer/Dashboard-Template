import { SearchIcon, BellIcon, Calendar } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex  w-full bg-amber-600">
      <div className="flex justify-between items-center  w-full">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">Dashboard Keuangan</span>
          <span className="text-slate-500 mt-1.5">
            Ringkasan data keuangan, transaksi terbaru, dan performa klinik.
          </span>
        </div>
        <div className="relative justify-center items-center flex">
          <SearchIcon className="text-gray-600 absolute left-3 w-5 h-5" />
          <input
            className="  w-60 h-10 rounded-lg border-2 border-gray-300 pl-10"
            type="text"
            alt=""
            placeholder="Cari Transaksi..."
          />
        </div>
        <div className="bg-amber-400 h-10 w-20">

        </div>
      </div>
      
    </div>
  );
}
