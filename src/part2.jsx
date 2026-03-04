
export function Part2() {
    return (
        <div className="container">
            <h1 className="text-center font-bold text-xl mt-10 after:content-['RED\_Group'] after:block">Channel:</h1>

            <input type="text" placeholder="enter email" className="focus:border-orange-400 
            outline-0 border border-solid border-white/50
            transition-colors duration-400 mx-auto block my-4 p-1 rounded-md
            placeholder:text-blue-200" />

            <button className="">click me</button>

            <div className="mx-auto w-30 h-15 text-center bg-orange-400 rounded-md shadow font-semibold
            transition-colors duration-300 md:bg-blue-400 lg:bg-purple-400 xl:bg-red-400 2xl:bg-green-400">
                adapitve block
            </div>

            <div className="perspective-distant mt-4">
                <iframe
                    src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
                    className="w-[80%] h-[80%] mx-auto rounded-2xl aspect-video rotate-x-40 rotate-z-20 transform-3d"
                />
            </div>


        </div>
    )
}
