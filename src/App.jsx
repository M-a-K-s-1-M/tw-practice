function App() {

  return (
    <div className="container mx-auto relative">
      <h1 className='text-5xl font-bold text-neutral text-center mt-32
      '>hello world</h1>

      <button className="block mt-5 rounded-full border border-white/50 border-solid bg-amber-600 px-2 mx-auto
      hover:bg-orange-400 transition-colors ease-in-out duration-300 cursor-pointer">
        click me
      </button>

      <div className="bg-blue-400 mt-5 w-42 h-32  ">width & height</div>

      <div className="flex items-center gap-5">
        <div className="bg-blue-300 w-20 h-20"></div>
        <div className="bg-blue-300 w-20 h-20"></div>

      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-green-300 w-full h-20"></div>
        <div className="bg-green-300 w-20 h-20"></div>
      </div>

      <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center">
        <div className="bg-white/80 rounded w-1/2 p-5">
          <h1 className="text-xl text-black font-semibold">modal window</h1>
          <p className="text-black text-base">
            asdfasdfa asdfasdf asdfasdf
          </p>
        </div>
      </div>

    </div>

  )
}

export default App