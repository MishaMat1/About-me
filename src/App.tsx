import './App.css'
import { AboutMe } from './main/AboutMe'
import { Introduction } from './main/Introduction'
import { MyWork } from './main/MyWork'
// import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className='text-white min-h-screen flex flex-col 
    justify-between p-8 bg-[#14191C]'>
      <header className='flex justify-end gap-10 text-white mb-30 text-2xl pr-4 md:pr-40'>
        <a href="#about" className='hover:text-[#00a8c6] transition-colors'>About me</a>
        <a href="#works" className='hover:text-[#00a8c6] transition-colors'> Works</a>
      </header>
        <Introduction />
        <AboutMe />
        <MyWork />
        <footer className='text-right md:pr-30 text-gray-500'>© All right reserved @ 2026</footer>
    </div>
  )
}

export default App
