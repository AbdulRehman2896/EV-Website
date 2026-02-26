import { useEffect, useState } from "react";
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";

export default function App() {
  let herodata = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to", text2: "your passion" },
  ];
  const [herocount,setherocount] = useState(0)
    const [playstatus,setplaystatus] = useState(false)
useEffect(()=>{
  setInterval(() => {
    setherocount((count)=>{return count===2?0:count+1})
  },3000);
},[])
  return<div>
<Background herocount={herocount} playstatus={playstatus} />
<Navbar />
<Hero setplaystatus={setplaystatus} herodata={herodata[herocount]} herocount={herocount} setherocount={setherocount} playstatus={playstatus} />
  </div>;
}
