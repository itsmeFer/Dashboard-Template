import Navbar from "@/app/components/navbar";
import Sidebar from "@/app/components/sidebar";

export default function mainKeuangan() {
  return (
    <div className="flex bg-slate-100 flex-1 ">
      <div>
        <Sidebar />
      </div>
      <div className="flex-col p-15 flex flex-1">
        
        <Navbar />

        <div className="bg-white w-100 h-100"></div>
      </div>
    </div>
  );
}
