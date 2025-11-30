import Image from "next/image";

export default function Home() {
  return (
    
    <div className="bg-gradient-to-r from-sky-300 via-sky-50 to-sky-300 min-h-screen 
          font-mono p-10 bg-fixed">
       
       <div className="flex justify-between">
      <div className="rounded-full bg-sky-400 h-10 w-30 text-center p-2 shadow-lg">
        <p>C.Mission</p>
      </div>

    <div className="rounded-full bg-sky-400 h-10 w-40 text-center p-2 shadow-lg">
      <button>Get Start →</button>
    </div>

       </div>

        <div className="p-25">
       <div className="text-center text-4xl font-bold">
          <p>You don't learn coding in a day, <br /> You learn it everyday</p>
          </div>
          
       <p className="text-center">Your Coding journey starts the moment you decide not to give up. <br />You will feel stuck, overwhelmed, and lost</p>

       <div className="flex items-center justify-center gap-10 mt-10">
        <div className="rounded-full bg-black h-10 w-40 text-center p-2 shadow-lg text-white">
          <button>Sign In Now</button>
        </div>

        <div className="rounded-full bg-sky-200 h-10 w-40 text-center p-2 shadow-lg">
          <button>More Over</button>
        </div>
       </div>
    
        </div>

        

    </div>
    
  )
}
