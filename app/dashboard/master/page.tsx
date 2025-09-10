

const master = () => {
    return (
        <>
        <div className="w-full border">
            <div className="w-full   h-[250px] bg-[#536EEF] rounded-b-full">
                
            </div>

            <div className="w-full h-screen   rounded-2xl border bg-[#F5F6FF]">
                <div className="border flex items-center gap-4 justify-center">
                    <div className="w-[300px] h-[140px] relative border rounded-sm bg-white">
                        <div className="w-full flex justify-between items-center">
                            <div className="flex flex-col border">
                                <h1 className="text-xl">Dosen</h1>
                                <h1 className="text-2xl">271</h1>
                            </div>
                            <div className="bg-red-500 w-[100px] h-[50px]"></div>
                        </div>
                        <div className="h-[5px] w-[250px] absolute -translate-x-1/2 bottom-2 left-1/2 bg-red-500"></div>
                    </div>
                    <div className="w-[300px] h-[140px] relative border rounded-sm bg-white">
                    <div className="h-[5px] w-[250px] absolute -translate-x-1/2 bottom-2 left-1/2 bg-green-500"></div>
                    </div>
                    <div className="w-[300px] h-[140px] relative border rounded-sm bg-white">
                    <div className="h-[5px] w-[250px] absolute -translate-x-1/2 bottom-2 left-1/2 bg-yellow-500"></div>
                    </div>
                </div>
            
            </div>
        </div>
        
        </>
    )
}

export default master