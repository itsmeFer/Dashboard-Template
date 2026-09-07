"use client";

import { useState } from "react";
import Sidebar from "@/app/components/sidebar";
import { dataPasien } from "@/app/data/patients";
import {
  Users2Icon,
  ArrowUp,
  User2Icon,
  ArrowDown,
  BanknoteArrowUpIcon,
  GlobeCheckIcon,
  SearchIcon,
  ArrowDownFromLineIcon,
} from "lucide-react";

export default function PasienPage() {
  const [terbaru, setTerbaru] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full bg-slate-100">
      <Sidebar />
      <div className="absolute flex mt-5 ml-80 w-100 h-10 text-2xl z-100">
        <span className="font-medium mt-5">Halo Ferdinand,</span>
      </div>

      <main className="flex-1 p-15 flex">
        <div className="h-full w-full rounded-2xl p-10 flex flex-col space-y-15">
          {/* Header Statistik: w-400 diganti w-full */}
          <div className="header w-full h-50 rounded-2xl p-10 items-center flex bg-white justify-center">
            <div className="bg-emerald-100 w-25 h-25 justify-center flex items-center rounded-full">
              <Users2Icon className="text-green-700 w-10 h-10" />
            </div>
            <div className="ml-3 flex flex-col gap-1">
              <p className="text-gray-400 text-lg">Total Customers</p>
              <span className="text-gray-700 font-bold text-2xl">5,120</span>
              <div className="flex">
                <ArrowUp className="text-green-600 mr-1" />
                <span className="text-emerald-500 mr-1 font-bold">16%</span>
                <span>This Month</span>
              </div>
            </div>
            <div className="border-r h-30 mx-12 border-gray-200"></div>
            <div className="bg-emerald-100 w-25 h-25 rounded-full flex items-center justify-center">
              <User2Icon className="text-green-700 w-10 h-10" />
            </div>
            <div className="ml-3 gap-1 flex flex-col">
              <p className="text-gray-400 text-lg">Members</p>
              <span className="text-gray-700 text-2xl font-bold">1,893</span>
              <div className="flex">
                <ArrowDown className="text-red-500" />
                <span className="text-red-600 ml-1">2%</span>
                <span className="ml-1">This Month</span>
              </div>
            </div>
            <div className="border-r h-30 mx-12 border-gray-200"></div>
            <div className="bg-emerald-100 w-25 h-25 rounded-full flex justify-center items-center">
              <BanknoteArrowUpIcon className="w-10 h-10 text-emerald-700" />
            </div>
            <div className="flex flex-col ml-3 gap-1">
              <p className="text-gray-400 text-lg">Total Income</p>
              <span className="text-gray-700 text-2xl font-bold">Rp.12313</span>
              <div className="flex">
                <ArrowUp className="text-green-700" />
                <span className="text-green-600">7%</span>
                <span className="ml-1">This Month</span>
              </div>
            </div>
            <div className="border-r mx-12 h-30 border-gray-200"></div>
            <div className="bg-emerald-100 h-25 w-25 rounded-full flex justify-center items-center">
              <GlobeCheckIcon className="w-10 h-10 text-green-700" />
            </div>
            <div className="ml-3 gap-1 flex flex-col">
              <p className="text-gray-400 text-lg">User Aktif</p>
              <span className="text-gray-700 font-bold text-2xl">492</span>
              <div className="flex -space-x-2 w-12 h-12">
                <img
                  className="rounded-full border-green-500 border"
                  src="/dashboard/PDum/1.jpg"
                  alt=""
                />
                <img
                  className="rounded-full border-green-500 border"
                  src="/dashboard/PDum/2.png"
                  alt=""
                />
                <img
                  className="rounded-full border-green-500 border"
                  src="/dashboard/PDum/3.png"
                  alt=""
                />
                <img
                  className="rounded-full border border-green-500"
                  src="/dashboard/PDum/4.png"
                  alt=""
                />
              </div>
            </div>
          </div>

          {/* Kartu Tabel Bawah */}
          <div className="bg-white w-full h-full rounded-2xl p-10">
            <div className="w-full flex items-center justify-between">
              {/* Sisi Kiri: Judul */}
              <div>
                <p className="font-semibold text-2xl">All Customers</p>
                <p className="text-emerald-500 mt-2">Active Members</p>
              </div>

              {/* Sisi Kanan: Search & Sort */}
              <div className="flex items-center gap-4">
                <div className="relative items-center flex border rounded-lg border-slate-300">
                  <SearchIcon className="w-6 h-6 absolute ml-3 text-slate-700" />
                  <input
                    type="text"
                    className="rounded-lg bg-slate-100 h-10 pl-12 pr-4 focus:outline-none"
                    placeholder="Search..."
                  />
                </div>

                {/* Tombol Sort: ditambah flex dan gap agar sejajar ke samping */}
                <button 
                onClick={() => setTerbaru(!terbaru)}
                className="bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg flex items-center gap-1">
                  <span className="text-slate-500">Sort by :</span>
                  <span className="font-semibold"> {terbaru ? "Newest" : "Oldest"} </span>
                  <ArrowDownFromLineIcon className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 mt-10 text-slate-400 text-center">
              <p>Nama lengkap</p>
              <p>Tempat, Tgl lahir</p>
              <p>Alamat Tempat Tinggal</p>
              <p>No. Telp</p>
            </div>
            <div className="border-b mt-5 -mx-10 border-slate-200"></div>
            <div className=" justify-between  text-center mt-5 ">
              {dataPasien.map((pasien) => (
                <div key={pasien.id}
                className="grid-cols-4 grid bg-slate-200 my-8 h-10 rounded-sm items-center"
                >
                  <span> {pasien.name} </span>
                  <span> {pasien.birth} </span>
                  <span> {pasien.address} </span>
                  <span> {pasien.phone} </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
