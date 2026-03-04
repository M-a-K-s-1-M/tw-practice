
export function PaymentForm() {
    return (
        <div className="p-5 w-10/12 mx-auto">
            <section className="mb-12">
                <div className="text-white mb-0.5">Your balance</div>

                <div className="flex items-center gap-2 mb-3.5">
                    <div className="shadow-2xl bg-yellow-400 rounded-full w-6 h-6 flex justify-center items-center">
                        <span className="italic font-bold text-red-400">V</span>
                    </div>

                    <div className="text-2xl font-bold">$1,999.57</div>
                </div>

                <button className="bg-blue-500 hover:bg-blue-600 transition-colors duration-200
                cursor-pointer text-white w-full py-2 rounded-md flex 
                items-center justify-center gap-2 font-medium">
                    <span>+</span>
                    <span>Buy credits</span>
                </button>
            </section>

            <section>
                <div className="flex justify-between mb-3">
                    <h2 className=" text-lg font-semibold">Payments cards</h2>

                    <button className="font-semibold text-blue-500 hover:text-blue-600 transition-colors
                     transition-transform duration-200 cursor-pointer hover:scale-110">
                        <span>+ </span>
                        <span>App card</span>
                    </button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <img src="#" alt="VISA" className="h-11 w-20 bg-blue-900 rounded-sm" />

                    <div className="flex gap-2 justify-between items-center w-full">
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <h3 className="font-medium">Domen Kralj</h3>
                                <p className="text-[0.7rem] font-semibold bg-blue-100 text-blue-400 py-[0.02rem] px-[0.3rem]
                                rounded-lg ">Primary</p>
                            </div>

                            <p className="opacity-50 text-xs">**** 6775</p>
                        </div>

                        <button className="font-bold rotate-270 h-4 w-4">V</button>
                    </div>

                </div>

                <div className="flex items-center gap-3 mb-5">
                    <img src="#" alt="MASTER" className="h-11 w-20 bg-black/70 rounded-sm" />

                    <div className="flex gap-2 justify-between items-center w-full">
                        <div>
                            <div className="flex gap-2 items-center mb-0.5">
                                <h3 className="font-medium">Domen Kralj</h3>
                                <p className="hidden text-[0.7rem] font-semibold bg-blue-100 text-blue-400 py-[0.02rem] px-[0.3rem]
                                rounded-lg ">Primary</p>
                            </div>

                            <p className="opacity-50 text-xs">**** 3009</p>
                        </div>

                        <button className="font-bold rotate-270 h-4 w-4">V</button>
                    </div>
                </div>
            </section>

            <section className="py-2 px-3 bg-gray-700 rounded-lg">
                <p className="text-sm">We are compliant with the payment card industry data security standard.</p>
            </section>
        </div>
    )
}
