"use client"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react"


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

    const [ada, setAda] = useState<string>("w-[300px]");
    const [textHidden, setTextHidden] = useState<string>("block")
    const [dropdownPegawai, setDropdownPegawai] = useState<string>("h-0")


    const handleClickMenu = (e:any) => {
        if(ada == "w-[300px]") {
            setAda("w-[40px]")
            setTextHidden("hidden")
        } else {
            setAda("w-[300px]")
            setTextHidden("block")
        }
    }

    const handleDropdown = (e:any) => {
        if(dropdownPegawai == "h-0") {
            setDropdownPegawai("h-[98px]")
        } else {
            setDropdownPegawai("h-0")
        }
    }

  return (
    <div>
      {/* <Navigasi /> */}
      <div className="flex w-full h-screen">
        <div className={`flex flex-col gap-4 ${ada} tranform-all duration-600 border border-red-300 overflow-hidden`}>
            {/* title and darkmode */}
            <div className="flex border items-center  gap-3">
                <h1 className={`text-2xl font-bold ${textHidden} text-[#536EEF]`}>SIKAWAN</h1> 
                <div className="bg-gray-400 rounded-md w-[40px] h-[20px] p-[3px]">
                    <div className="w-[14px] h-[14px] bg-white rounded-full"></div>    
                </div>   
            </div>
            <Link href={"/dashboard"} className="mouse-pointer flex items-center justify-between px-2 border">
                <div className="flex items-center gap-2">
                <div className="w-[30px] h-[30px] bg-white shadow-2xl">
                    <Image 
                     width={300}
                     height={300}
                     className="w-ful h-full object-fit"
                     alt="icon"
                     src={"/icon/Database.png"}
                    />
                </div>
                <h1 className={`text-[#95979E] ${textHidden}`}>Dashboard</h1>
                </div>
                <div className="w-[14px] h-[14px]">
                <Image 
                     width={300}
                     height={300}
                     className="w-ful h-full object-fit"
                     alt="icon"
                     src={"/icon/down.png"}
                    />
                </div>
            </Link>  
            <Link href={"/dashboard/master"} className="mouse-pointer flex items-center justify-between px-2 border">
                <div className="flex items-center gap-2">
                <div className="w-[30px] h-[30px] bg-white shadow-2xl">
                    <Image 
                     width={300}
                     height={300}
                     className="w-ful h-full object-fit"
                     alt="icon"
                     src={"/icon/Icon.png"}
                    />
                </div>
                <h1 className={`text-[#95979E] ${textHidden}`}>Master</h1>
                </div>
                <div onClick={handleDropdown} className="w-[14px] h-[14px]">
                <Image 
                     width={300}
                     height={300}
                     className="w-ful h-full object-fit"
                     alt="icon"
                     src={"/icon/down.png"}
                    />
                </div>
            </Link>
            {/* dropdown pegawai */}
            <div className={`flex gap-2 flex-col items-center ${dropdownPegawai} w-[220px] bg-[#F5F6FF] mx-auto overflow-hidden`}>
                <p className="text-[#95979E]">Jenis Pegawai</p>
                <p className="text-[#95979E]">Status Pegawai</p>
                <p className="text-[#95979E]">Agama</p>
            </div>
        </div>

        {/* menu */}
        <div onClick={handleClickMenu} className="border mouse-pointer w-[30px] h-[30px]">
            <Image 
                src={"/icon/Menu.png"}
                height={300}
                width={300}
                alt="menu"
            />
        </div>
        <main className="bg-primary h-full w-full border border-blue-500">{children}</main>
      </div>
    </div>
  );
}