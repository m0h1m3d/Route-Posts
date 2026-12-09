import { useState } from "react";
import LoginC from "../Auth/Login/LoginC";
import RegisterC from "../Auth/Register/RegisterC";
import InfoCard from "../../Components/Ui/InfoCard";

export default function Home() {
  const [auth, setAuth] = useState(false);
  return (
    <div className="mx-auto px-4 py-8 flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="md:w-2/3 w-full">
        <h1 className="hidden text-5xl font-extrabold tracking-tight text-[#00298d] sm:text-6xl lg:block">Route Posts</h1>
        <h2 className="hidden mt-4 text-2xl font-medium leading-snug text-slate-800 lg:block">Connect with friends and the world around you on Route Posts.</h2>

        <div className="mt-6 rounded-2xl border border-[#c9d5ff] bg-white/80 p-4 shadow-sm backdrop-blur sm:p-5">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#00298d]">About Route Academy</h3>
          <h2 className="mt-1 text-lg font-bold text-slate-900">Egypt's Leading IT Training Center Since 2012</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Route Academy is the premier IT training center in Egypt,
            established in 2012. We specialize in delivering high-quality
            training courses in programming, web development, and application
            development. We've identified the unique challenges people may face
            when learning new technology and made efforts to provide strategies
            to overcome them.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <InfoCard num="2012" text="FOUNDED"></InfoCard>
              <InfoCard num="40K+" text="GRADUATES"></InfoCard>
              <InfoCard num="50+" text="PARTNER COMPANIES"></InfoCard>
              <InfoCard num="5" text="BRANCHES"></InfoCard>
              <InfoCard num="20" text="DIPLOMAS AVAILABLE"></InfoCard>
          </div>
        </div>
      </div>
      <div className="md:w-1/3 w-full bg-white p-6 rounded-xl">
        <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            className={`${auth ? " bg-white text-[#00298d] " : " bg-transparent text-slate-600 "} font-bold py-2 px-4 rounded-xl cursor-pointer`}
            onClick={() => setAuth(true)}
          >
            Login
          </button>
          <button
            className={`${!auth ? " bg-white text-[#00298d] " : " bg-transparent text-slate-600 "} font-bold py-2 px-4 rounded-xl cursor-pointer`}
            onClick={() => setAuth(false)}
          >
            Register
          </button>
        </div>
        {auth ? <LoginC></LoginC> : <RegisterC></RegisterC>}
      </div>
    </div>
  );
}
