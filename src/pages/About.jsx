import React from "react";

const projectHighlights = [
  {
    title: "Interactive Product Showcase",
    description:
      "A dynamic hero carousel built using react-slick with autoplay and custom navigation arrows to highlight featured products and improve user engagement.",
  },
  {
    title: "Global Cart State Management",
    description:
      "The cart is managed globally using React Context API, enabling add, increase, and decrease operations across multiple components without prop drilling.",
  },
  {
    title: "Persistent Shopping Cart",
    description:
      "Cart data is stored in localStorage, allowing users to retain items even after refreshing or reopening the browser. This simulates a real-world shopping experience without backend integration.",
  },   
  {
    title: "Authentication-Ready UI",
    description:
      "Clerk components are integrated at the UI level to display sign-in and user profile elements, preparing the application for future authentication features.",
  },
];

const techStack = [
  "React",
  "React Router",
  "Context API",
  "localStorage",
  "Clerk (UI Integration)",
  "React Slick",
  "Tailwind CSS",
  "REST APIs",
];

const learningExperience = [
  "Persisting application state using localStorage and useEffect",
  "Synchronizing React state with browser storage",
  "Designing scalable global state using Context API",
  "Building UI that is future-ready for authentication",
  "Separating business logic from presentation components",
];

const commonMistakes = [
  "Overwriting localStorage state instead of syncing it properly",
  "Mutating cart state instead of returning new arrays",
  "Storing derived values instead of source data",
  "Mixing persistence logic inside UI components",
  "Assuming authentication is required for cart functionality",
];

const team = [
  {
    name: "Unpopularpa1",
    role: "Frontend(React) Developer",
    bio: "Frontend developer focused on building scalable React applications with clean and scalable architecture, and production-ready UI patterns. And also focusing on learning and understanding MERN stack later.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-gray-800 text-white px-6 py-12">
      <div className="max-w-6xl mx-auto space-y-14">

        {/* HEADER */}
        <section className="text-center space-y-4">
          <h1 className='font-bold text-2xl'>e<span className='text-orange-400'>Z</span>eshop</h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            e<span className='text-orange-400'>Z</span>eshop is a modern e-commerce frontend built with React. The project
            focuses on real-world frontend architecture, including persistent
            cart management, global state handling, and authentication-ready UI.
          </p>
        </section>

        {/* PROJECT HIGHLIGHTS */}
        <section className="grid md:grid-cols-2 gap-8">
          {projectHighlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900/60 rounded-xl p-6 hover:scale-[1.02] transition-transform"
            >
              <h3 className="text-xl font-semibold text-orange-400 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        {/* TECH STACK */}
        <section className="bg-gray-900/60 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">🛠 Technology Stack</h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* LOCAL STORAGE */}
        <section className="bg-gray-900/60 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">
            💾 Cart Persistence with localStorage
          </h2>
          <p className="text-gray-300 leading-relaxed">
            The cart state is synchronized with the browser’s localStorage using
            React’s useEffect hook. This ensures that cart items remain available
            across page refreshes and browser sessions, mimicking behavior seen
            in real e-commerce platforms.
          </p>
        </section>

        {/* CLERK SECTION */}
        <section className="bg-gray-900/60 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">
            🔐 Authentication (UI Ready)
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Clerk is currently integrated only at the UI level to display sign-in
            and user profile components. While authentication is not enforced
            yet, this setup prepares the application for future secure user flows
            such as protected routes and user-specific cart data.
          </p>
        </section>

        {/* LEARNING EXPERIENCE */}
        <section className="bg-gray-900/60 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">🧠 Learning Experience</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            {learningExperience.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>

        {/* COMMON MISTAKES */}
        <section className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-red-400">
            ⚠️ Common Mistakes Avoided
          </h2>
          <ul className="list-disc list-inside space-y-2 text-red-300">
            {commonMistakes.map((mistake, index) => (
              <li key={index}>{mistake}</li>
            ))}
          </ul>
        </section>

        <section className="bg-gray-900/60 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-6">👨‍💻 Team / Developer</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="border border-gray-700 rounded-lg p-5 hover:bg-gray-800 transition"
              >
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-orange-400 font-medium">{member.role}</p>
                <p className="text-gray-300 mt-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center text-gray-400 text-sm">
          This project is a frontend-focused learning application and is designed
          to evolve with backend integration and full authentication in the
          future.
        </section>

      </div>
    </div>
  );
};

export default About;
