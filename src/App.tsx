import './App.css'
import { AboutMe } from './main/AboutMe'
import { Introduction } from './main/Introduction'
import { MyWork } from './main/MyWork'
// import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className='text-white min-h-screen flex flex-col justify-between p-8 bg-[#14191C]'>
      <header className='text-end text-white text-2xl px-8 py-6 gap-6 mb-30'>
        <a href="#about" className='gap-4 pr-10 hover:text-[#00a8c6] transition-colors'>About me</a>
        <a href="#works" className='gap-4 pr-40 hover:text-[#00a8c6] transition-colors'> Works</a>
      </header>
        <Introduction />
        <AboutMe />
        <MyWork />
        <footer className='text-right pr-30 text-gray-500'>© All right reserved @ 2026</footer>
    </div>
  )
}

export default App
