"use client"

const BoxContent = () => {
    return (
        <>
            <div className="w-full h-screen absolute top-10 right-5  rounded-2xl border bg-[#F5F6FF]">
                <div className="border flex items-center gap-4 justify-center">
                    <div className="w-[300px] h-[140px] relative border rounded-sm bg-white">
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
        </>
    )
}

export default BoxContent