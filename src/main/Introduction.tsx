import { Mail, Phone } from 'lucide-react'

export function Introduction() {
  return (
    <div className="flex flex-col items-center justify-center my-auto space-y-6 mb-75">
      <div className='text-left'>
        <h1 className="text-5xl font-bold mb-8 tracking-wide">
          Hello!
        </h1>
        <h2 className="text-5xl font-bold mb-10">
          I`m <span className="text-[#00a8c6]">Matviiv Mykhailo.</span>
        </h2>
        <p className="text-2xl font-light text-slate-300 mb-10 tracking-wide">
          Novice Web Developer
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-8 mb-8 text-sm font-semibold">
        <a
          href="mailto:mistermat2016@gmail.com"
          className="flex items-center gap-3 hover:text-[#00a8c6] transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center">
            <Mail className="w-4 h-4" />
          </div>
          mistermat2016@gmail.com
        </a>

        <a
          href="tel:+48123456789"
          className="flex items-center gap-3 hover:text-[#00a8c6] transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center">
            <Phone className="w-4 h-4" />
          </div>
          +48 123 456 789
        </a>
      </div>
    </div>
  )
}