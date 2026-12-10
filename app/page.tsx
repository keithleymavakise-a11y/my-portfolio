import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      {/* HERO SECTION */}
      <section className="flex flex-col gap-6 pt-10">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Hi, I'm <span className="text-blue-500">Mavakise Keithley</span>.
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-400 font-medium">
          Aspiring Full Stack Engineer & Cloud Enthusiast.
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
          V8 PLUS LEBEN HIER KOMME ICH. I am currently transitioning from IT student to a professional software engineer, 
          focusing on the Next.js ecosystem and AWS cloud computing.
        </p>
        <div className="flex gap-4 pt-4">
          <Link 
            href="/projects" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View My Projects
          </Link>
          <a 
            href="https://github.com/keithleymavakise-a11y" 
            target="_blank" 
            className="border border-gray-700 hover:border-gray-500 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="flex flex-col gap-6 border-t border-gray-800 pt-10">
        <h3 className="text-2xl font-bold">Current Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "AWS (Learning)"].map((skill) => (
            <span 
              key={skill} 
              className="bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}