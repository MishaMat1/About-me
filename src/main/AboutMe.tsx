import '../index.css'

export function AboutMe() {
    return (
        <div className='flex flex-col items-center mb-75'>
            <h1 id='about' className='mb-10 md:mb-0 text-white text-3xl'>About me :D</h1>
            <div className="flex flex-col md:flex-row items-center gap-6 max-w-3xl">
                <img src="https://media.tenor.com/hKeYgClrQywAAAAj/chibi-anime-boy.gif" alt="" />
                <p className="mb-5 md:mb-0 text-xl text-left">I'm a beginner web developer and
                    i don't have a lot of experience for now.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid modi placeat
                    veritatis, doloribus quibusdam recusandae vitae inventore laudantium iure sequi?</p>
            </div>
            <div className='flex gap-4'>
                <span className="programming">
                    JS/TS
                </span>
                <span className="programming">
                    HTML/CSS
                </span>
                <span className="programming">
                    React JS/TS
                </span>
            </div>

        </div>
    )
}
