import { useState } from 'react'
import { projects } from './MyProjects'

export function MyWork() {

    const [activeTab, setActiveTab] = useState('All')

    const filteredProjects = activeTab === 'All'
        ? projects
        : projects.filter((project) => project.category === activeTab);

    return (
        <div>
            <h1 id="works" className="text-5xl font-bold text-center mb-10">My works</h1>
            <div className="flex justify-center gap-10 mb-10">
                <button className={activeTab === "All" ?
                    "text-[#00a8c6] border-b-3 border-[#00a8c6] text-3xl" : "text-3xl cursor-pointer"} 
                    onClick={() => setActiveTab("All")}>All</button>
                <button className={activeTab === "Web Design" ?
                    "text-[#00a8c6] border-b-3 border-[#00a8c6] text-3xl" : "text-3xl cursor-pointer"}  
                    onClick={() => setActiveTab("Web Design")}>Web Design</button>
                <button className={activeTab === "Web Applications" ?
                    "text-[#00a8c6] border-b-3 border-[#00a8c6] text-3xl" : "text-3xl cursor-pointer"} 
                     onClick={() => setActiveTab("Web Applications")}>Web Applications</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}    
                        className="overflow-hidden rounded-2xl aspect-square group bg-gray-800"
                    >
                        <img
                            src={project.src}
                            alt={project.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}