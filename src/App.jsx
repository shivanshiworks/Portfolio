import './App.css'

function App() {
return ( <div className="min-h-screen bg-[#f7f0ec] text-[#2c2522]">


  <nav className="flex justify-between items-center px-12 py-10 border-b border-[#d8cfc8]">
    <h1 className="text-2xl font-semibold">
      Shivanshi Priyadarshi
    </h1>

    <div className="space-x-8 text-sm uppercase tracking-wider">
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <section className="max-w-6xl mx-auto px-8 py-32 text-center">
    <p className="tracking-[0.4em] uppercase text-sm text-[#7d726d] mb-6">
      Computer Science Engineering Student
    </p>

    <h1 className="text-7xl md:text-8xl font-light mb-8">
      Shivanshi
      <br />
      Priyadarshi
    </h1>

    <p className="max-w-2xl mx-auto text-lg text-[#7d726d] leading-relaxed">
      Full-Stack Development • AI Systems • Business Technology
      Solutions • Entrepreneurship
    </p>
  </section>

  <section
    id="about"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-10">
      About Me
    </h2>

    <p className="text-lg text-[#5f5652] leading-9 max-w-5xl">
      Computer Science Engineering student at Manipal Institute of
      Technology with strong interests in full-stack development,
      AI-driven systems, and business-focused technology solutions.
      Experienced in developing web applications, AI-based systems,
      and data-driven platforms using Django, Flask, MediaPipe, and
      related technologies. Demonstrates entrepreneurial thinking
      through digital brand collaborations and audience engagement
      campaigns. Passionate about emerging technologies, continuous
      learning, and solving real-world problems through scalable
      software systems.
    </p>
  </section>

  <section
    id="experience"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-12">
      Experience
    </h2>

    <div className="mb-16">
      <h3 className="text-2xl font-semibold mb-2">
        IT Intern | Jamal Jaroudi Co. for Contracting
      </h3>

      <p className="text-[#7d726d] mb-5">
        Riyadh, Saudi Arabia | Jun 2025 – Jul 2025
      </p>

      <ul className="list-disc pl-6 space-y-3 text-[#5f5652]">
        <li>
          Supported day-to-day IT and digital operations including
          internal systems assistance and structured data handling
          workflows.
        </li>

        <li>
          Developed practical understanding of operational business
          processes and organizational workflows within a corporate
          environment.
        </li>

        <li>
          Maintained technical documentation, organized information
          management systems, and contributed to operational
          reporting.
        </li>

        <li>
          Collaborated with cross-functional teams while
          demonstrating adaptability, professionalism, and
          communication skills.
        </li>
      </ul>
    </div>

    <div>
      <h3 className="text-2xl font-semibold mb-5">
        Brand Collaborations & Digital Promotion | Freelance
      </h3>

      <ul className="list-disc pl-6 space-y-3 text-[#5f5652]">
        <li>
          Collaborated with brands including Paradyes and
          LeafyAffair for digital promotion and audience engagement
          campaigns.
        </li>

        <li>
          Worked on brand positioning, audience-focused marketing
          strategies, and social media communication.
        </li>

        <li>
          Gained exposure to entrepreneurial thinking, consumer
          engagement, business communication, and partnership
          management.
        </li>
      </ul>
    </div>
  </section>

  <section
    id="projects"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-12">
      Projects
    </h2>

    <div className="space-y-16">

      <div>
        <h3 className="text-2xl font-semibold mb-4">
          PosePerfect — AI-Based Yoga Pose Detection System
        </h3>

        <ul className="list-disc pl-6 space-y-3 text-[#5f5652]">
          <li>
            Developed a web-based AI application using MediaPipe and
            Flask to detect yoga poses through webcam input.
          </li>

          <li>
            Implemented real-time posture feedback using joint-angle
            computation and movement analysis.
          </li>

          <li>
            Integrated computer vision pipelines for efficient live
            body tracking and posture correction.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4">
          Expense Tracker — Django-Based Group Expense Management
          Application
        </h3>

        <ul className="list-disc pl-6 space-y-3 text-[#5f5652]">
          <li>
            Built a full-stack expense management platform inspired
            by Splitwise using Django and SQLite.
          </li>

          <li>
            Implemented user authentication, group management,
            balance computation, settlement tracking, and CRUD
            functionality.
          </li>

          <li>
            Developed support for equal, exact, and percentage-based
            expense splitting with automated balance calculations.
          </li>

          <li>
            Integrated responsive dashboards and analytics
            visualizations using Chart.js.
          </li>
        </ul>
      </div>
    </div>
  </section>

  <section
    id="certifications"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-12">
      Certifications
    </h2>

    <ul className="space-y-5 text-[#5f5652]">
      <li>Network Basics — Cisco</li>

      <li>
        Digital Marketing: Customer Engagement, Social Media,
        Planning & Analytics — University of Illinois
        Urbana-Champaign
      </li>

      <li>
        Digital Marketing: Platforms, Data & Technologies —
        University of Illinois Urbana-Champaign
      </li>
    </ul>
  </section>

  <section
    id="activities"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-12">
      Leadership & Extracurriculars
    </h2>

    <div className="space-y-12">

      <div>
        <h3 className="text-2xl font-semibold mb-2">
          Core Committee Member | MIT Manipal
        </h3>

        <p className="text-[#7d726d] mb-4">
          Oct 2025
        </p>

        <ul className="list-disc pl-6 space-y-2 text-[#5f5652]">
          <li>
            Created and managed sponsor outreach databases for
            college events.
          </li>

          <li>
            Coordinated with potential sponsors and supported
            collaboration and negotiation processes.
          </li>

          <li>
            Helped align sponsor deliverables with branding and
            outreach objectives.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-2">
          English Mentor | Each One Teach One
        </h3>

        <p className="text-[#7d726d] mb-4">
          Dubai, UAE | Apr 2022
        </p>

        <ul className="list-disc pl-6 space-y-2 text-[#5f5652]">
          <li>
            Conducted bi-weekly online sessions focused on spoken
            English and workplace communication.
          </li>

          <li>
            Improved participants’ confidence, fluency, and
            professional communication readiness.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-2">
          Football
        </h3>

        <ul className="list-disc pl-6 space-y-2 text-[#5f5652]">
          <li>
            Represented the UAE in an international football
            tournament.
          </li>

          <li>
            Consistently represented MIT Manipal in Inter-MAHE,
            BITS Goa, MIT Bangalore and other inter-collegiate
            tournaments.
          </li>
        </ul>
      </div>

    </div>
  </section>

  <section
    id="contact"
    className="max-w-6xl mx-auto px-8 py-24 border-t border-[#d8cfc8]"
  >
    <h2 className="text-5xl font-light mb-12">
      Let's Connect
    </h2>

    <div className="space-y-4 text-[#5f5652]">
      <p>Email: priyadarshi.shivanshi@gmail.com</p>
      <p>LinkedIn: https://www.linkedin.com/in/shivanshi-priyadarshi-113a851a7  </p>
    </div>
  </section>

</div>

)
}

export default App
