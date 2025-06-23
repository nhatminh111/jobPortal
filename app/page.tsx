import Link from "next/link"
import CategoryCard from "@/components/category-card"
import JobCard from "@/components/job-card"

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-[#0d1117] dark:text-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0f0f1c] to-[#141a33] text-white py-32 px-4 md:px-8 lg:px-16 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-[#2e8eff]">WORKSPACE</span>{" "}
            <span className="text-gray-300">EXPERIENCE</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Where you can explore, customize and experience your ideal work environment in your own style. We provide an intuitive and immersive experience.
          </p>
          <button className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
            Get started
          </button>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-100 dark:bg-[#0e1525] py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How WXS Work?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Create account",
                desc: "Create a business account if you're a business or a regular user if you're a job seeker.",
                icon: "👤",
              },
              {
                title: "Test",
                desc: "Complete a test designed just for you and get the result right after that.",
                icon: "🧪",
              },
              {
                title: "Experience real task",
                desc: "Perform hands-on tasks to show your ability and readiness.",
                icon: "🛠️",
              },
              {
                title: "Get feedbacks from businesses",
                desc: "Get a detailed review of your task and improve from there.",
                icon: "📩",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#1b263b] p-6 rounded-lg shadow-sm hover:shadow-md transition hover:border hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16 px-6 bg-white dark:bg-[#0d1117]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Popular Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            <CategoryCard icon="laptop" title="UI/UX & Design" jobCount={2200} />
            <CategoryCard icon="code" title="Code & Programming" jobCount={3100} />
            <CategoryCard icon="shopping-cart" title="Digital Marketing" jobCount={1800} />
            <CategoryCard icon="database" title="Data & Analytics" jobCount={1650} />
            <CategoryCard icon="briefcase" title="Finance & Legal" jobCount={1400} />
            <CategoryCard icon="heart" title="Health & Care" jobCount={1300} />
            <CategoryCard icon="users" title="HR & People" jobCount={1250} />
            <CategoryCard icon="truck" title="Logistics" jobCount={1100} />
          </div>
        </div>
      </section>

      {/* Recent Jobs */}
      <section className="py-16 px-6 bg-gray-50 dark:bg-[#0e1525]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Recent Jobs</h2>
            <Link href="/jobs" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              View all
            </Link>
          </div>
          <div className="grid gap-6">
            <JobCard id="1" title="Security Director" company="SecureTech Inc." location="New York" type="Full-time" salary="$120K–$140K"  logo="https://tse1.mm.bing.net/th?id=OIP.S6HAdJi83CIGaDWk7YKxRwAAAA&pid=Api&P=0&h=220" />
            <JobCard id="2" title="Creative Facilitator" company="StudioX" location="LA" type="Full-time" salary="$90K–$110K" logo="https://tse2.mm.bing.net/th?id=OIP.CXbvf0v4QDPSWcRjY4OBwwAAAA&pid=Api&P=0&h=220" />
            <JobCard id="3" title="Planner" company="TechHive" location="Texas" type="Full-time" salary="$100K–$120K" logo="https://tse4.mm.bing.net/th?id=OIP.WDBEbw65yPjdqq2Q4WA0EwHaHB&pid=Api&P=0&h=220" />
          </div>
        </div>
      </section>

      {/* Upload CV Section */}
     <section className="bg-blue-50 dark:bg-[#142135] py-20 px-4 md:px-8 lg:px-16">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
    <div className="flex-1 text-center md:text-left">
      <h2 className="text-4xl font-bold mb-4">Upload Your CV</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Let your skills shine and connect with employers more efficiently. AI-powered CV scanning included.
      </p>
      <a
        href="#"
        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
      >
        Upload Now
      </a>
    </div>
    <div className="flex-1">
      <img
        src="https://static.vecteezy.com/system/resources/previews/001/879/478/original/write-a-resume-personal-profile-cv-to-apply-for-job-jobseekers-for-typewriter-recruitment-agency-business-we-re-hiring-employee-illustration-for-business-card-banner-brochure-flyer-free-vector.jpg"
        alt="Upload CV Banner"
        className="h-25 w-full object-cover rounded-lg"
      />
    </div>
  </div>
</section>

    </main>
  )
}