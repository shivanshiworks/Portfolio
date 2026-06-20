function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold">Shivanshi Priyadarshi</h1>

        <div className="space-x-6">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-8 py-24">
        <h2 className="text-6xl font-bold mb-4">
          Computer Science Student
        </h2>

        <p className="text-xl text-gray-400">
          Building projects, learning technology and exploring startups.
        </p>
      </section>

      <section id="about" className="max-w-5xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-gray-300">
          I'm a B.Tech CSE student passionate about software,
          startups and technology.
        </p>
      </section>

      <section id="projects" className="max-w-5xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>

        <div className="grid gap-6">
          <div className="border border-gray-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold">PosePerfect</h3>
            <p className="text-gray-400">
              Yoga pose detection and correction.
            </p>
          </div>

          <div className="border border-gray-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold">Expense tracker</h3>
            <p className="text-gray-400">
              Modern splitwise
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <p>Email: priyadarshi.shivanshi@gmail.com</p>
      </section>
    </div>
  )
}

export default App