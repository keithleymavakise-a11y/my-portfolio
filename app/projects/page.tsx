import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">My Projects</h1>
        <p className="text-gray-400 text-lg">
          A collection of things I've built, am building, and plan to build as I master full-stack engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4 hover:border-gray-700 transition-colors"
          >
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold">{project.title}</h2>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                project.status === "Completed" ? "bg-green-500/10 text-green-400" :
                project.status === "In Progress" ? "bg-blue-500/10 text-blue-400" :
                "bg-gray-500/10 text-gray-400"
              }`}>
                {project.status}
              </span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed flex-grow">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-md">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}