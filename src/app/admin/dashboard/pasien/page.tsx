import Sidebar from "@/app/components/sidebar";
import {
  Users2Icon,
  ArrowUp,
  User2Icon,
  ArrowDown,
  BanknoteArrowUpIcon,
  GlobeCheckIcon,
} from "lucide-react";

export default function PasienPage() {
  return (
    <div className="relative flex min-h-screen w-full bg-slate-100">
      <Sidebar />
      <div className="absolute flex mt-5 ml-80 w-100 h-10 text-2xl z-100">
        <span className="font-medium mt-5 ">Halo Ferdinand,</span>
      </div>

      <main className="flex-1 p-15">
        <div className="h-full w-full rounded-2xl  p-10 justify-center flex ">
          <div className="header w-full h-50 bg-greeborder-green-500 rounded-2xl p-10 items-center flex bg-white">
            <div className="bg-emerald-100 w-25 h-25 justify-center flex items-center rounded-full ">
              <Users2Icon className="text-green-700 w-10 h-10 "></Users2Icon>
            </div>
            <div className="ml-3 flex flex-col gap-1 ">
              <p className="text-gray-400 text-lg">Total Customers</p>
              <span className="text-gray-800 font-bold text-2xl">5,120</span>
              <div className="flex">
                <ArrowUp className="text-green-600 mr-1" />{" "}
                <span className="text-emerald-500 mr-1 font-bold">16%</span>{" "}
                <span>This Month</span>
              </div>
            </div>
            <div className="border-r h-30 mx-12 border-gray-200"></div>
            <div className="bg-emerald-100 w-25 h-25 rounded-full flex items-center justify-center">
              <User2Icon className="text-green-700 w-10 h-10"></User2Icon>
            </div>
            <div className="ml-3 gap-1 flex flex-col ">
              <p className="text-gray-400 text-lg">Members</p>
              <span className="text-2xl font-bold">1,893</span>
              <div className="flex ">
                <ArrowDown className="text-red-500" />
                <span className="text-red-600 ml-1">2%</span>
                <span className="ml-1">This Month</span>
              </div>
            </div>
            <div className="border-r h-30 mx-12 border-gray-200"> </div>
            <div className=" bg-emerald-100 w-25 h-25 rounded-full flex justify-center items-center">
              <BanknoteArrowUpIcon className="w-10 h-10 text-emerald-700" />
            </div>
            <div className="flex flex-col ml-3 gap-1">
              <p className="text-gray-400 text-lg">Total Income</p>
              <span className="text-2xl font-bold">Rp.12313</span>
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
              <p className=" text-gray-400 text-lg">User Aktif</p>
              <span className="text-gray-700 font-bold text-2xl">492</span>
              <div className="flex">
                <img
                  className="w-10 h-10 rounded-full  border-green-500 border"
                  src="/dashboard/PDum/1.jpg"
                  alt=""
                />
                <img
                  className="w-10 h-10 rounded-full  border-green-500 border"
                  src="/dashboard/PDum/2.png"
                  alt=""
                />
                <img
                  className="w-10 h-10 rounded-full  border-green-500 border"
                  src="/dashboard/PDum/3.png"
                  alt=""
                />
                <img
                  className="w-10 h-10 rounded-full border  border-green-500"
                  src="/dashboard/PDum/4.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
