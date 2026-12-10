export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
      
      <div className="prose prose-invert prose-lg">
        <p>
          Hello! I'm an IT student currently pursuing a path toward Full Stack Software Engineering with a heavy focus on Cloud Computing. 
        </p>
        <p>
          My journey started with curiosity—how do websites actually work? That curiosity led me to Next.js, React, and the AWS ecosystem. I believe the best way to learn is by building. This website is a living example of that philosophy; I built it from scratch to understand every layer of the stack, from the UI components down to the deployment pipeline.
        </p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4 text-white">What I'm Focused On</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-400">
          <li><strong className="text-gray-200">Frontend:</strong> Building responsive, accessible interfaces with React and Next.js.</li>
          <li><strong className="text-gray-200">Backend:</strong> Creating APIs and understanding server-side logic.</li>
          <li><strong className="text-gray-200">Cloud:</strong> Deploying and managing infrastructure using AWS.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Get in Touch</h2>
        <p>
          I'm always open to connecting with other developers, mentors, or anyone who shares a passion for building things on the web. 
          Feel free to reach out via <a href="mailto:your-keithleymavakise@gmail.com" className="text-blue-500 hover:underline">email</a> or connect with me on <a href="https://github.com/yourusername" className="text-blue-500 hover:underline">GitHub</a>.
        </p>
      </div>
    </div>
  );
}