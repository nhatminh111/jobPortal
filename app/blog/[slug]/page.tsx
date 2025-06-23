// app/blog/[slug]/page.tsx
import Image from "next/image"
import Link from "next/link"
const posts = [
  {
    title: "30 Behavioral Interview Questions With Smart Answers",
    slug: "post-1",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fcuu1aktbmd3kn6xlsbfd.png",
    excerpt: "Master these top 30 behavioral questions to stand out and feel confident in interviews.",
    content: `When it comes to landing your dream job, nailing the technical questions is only half the battle. Today, most employers are just as interested in how you handle real-world challenges, work with others, and grow from experience. That’s where behavioral interview questions come in. Mastering these questions not only helps you stand out from other candidates, but also proves that you’re ready to thrive in any workplace environment. Here are the top 30 behavioral interview questions to help you stand out and feel confident. 💪🏻

Let’s dive in! 🔥

1. 🧠 Tell me about a time you had to deal with a difficult coworker.
In a previous job, a team member often missed deadlines, which impacted our project delivery. Instead of escalating immediately, I scheduled a one-on-one coffee chat to understand their side. I learned they were overwhelmed with tasks, so I helped redistribute the workload and also suggested we communicate timelines better. After that, we collaborated smoothly, and the project finished on time. ☕
  
2. 🕒 Describe a time when you were under a lot of pressure. How did you handle it?
During our product launch, a bug was discovered the night before go-live. I stayed calm, coordinated with the QA and development teams, and we pushed a patch within hours. I also kept stakeholders informed with regular updates. The launch was a success, and we even got kudos from the client. 🚀

3. 📅 Give an example of a goal you set and how you achieved it.
I wanted to become a certified Scrum Master within six months to support my team better. I broke the process into phases: weekly study sessions, mock exams, and a mentorship chat every two weeks. I passed the exam in five months and implemented agile practices that improved team velocity by 20%. 📈

4. 🧩 Tell me about a mistake you made and what you learned from it.
Once, I misunderstood a client's requirement, which led to redoing a module. I immediately owned the mistake, apologized, and involved the client directly in future check-ins to avoid gaps. Since then, I've always clarified expectations early and triple-checked specs. ✅

5. 🤝🏻 Describe a situation where you had to work closely with someone very different from you.
I partnered with a colleague from another department with a very analytical, data-heavy approach, while I'm more creative. Initially, our perspectives clashed. But over time, we respected each other’s strengths and learned to merge data-driven insights with creative strategies. Our joint campaign boosted engagement by 30%. 📊

6. ⏳ Tell me about a time you had to meet a tight deadline.
We had three days to finalize a client proposal after a last-minute request. I quickly delegated tasks, created a shared timeline, and held daily check-ins. We delivered the proposal early, and the client appreciated our responsiveness, awarding us the project. ⏰

7. 🎯 Have you ever had to motivate others? What did you do?
During a long and tedious project phase, morale dipped. I organized informal weekly check-ins with fun themes, acknowledged wins (big and small), and shared the 'why' behind our efforts. This renewed motivation helped us complete the phase ahead of schedule. 🎉

`,
    date: "May 20, 2025",
    category: "Interview Tips",
    author: "WXS Team"
  },
  {
  title: "GitHub's MCP Server: You Can Now Talk to Your Repos",
  slug: "post-2",
  image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fnbcngjowyg9k7pu5xhv4.png",
  excerpt: "GitHub’s new MCP server lets AI agents access and interact with your repos—automation meets intelligence.",
  content: `### What Happened – GitHub Released its Model Context Protocol Server

GitHub has released a new open-source Model Context Protocol (MCP) server as part of its latest GitHub Copilot update. Announced in April 2025, the release marks GitHub’s first implementation of the MCP standard developed by Anthropic. The new server is a complete rewrite in Go, preserving **100% of the old server’s functionality** while adding improvements like customizable tool descriptions, integrated code scanning, and a new \`get_me\` function for natural language queries like “show me my private repos”.

By releasing its own MCP server, GitHub provides an official gateway for agents to interact with GitHub features (repos, PRs, issues, etc.). Developers can automate workflows, extract and analyze repo data, and build AI-powered tools that integrate deeply with GitHub. Notably, Visual Studio Code now has **native MCP support** in GitHub Copilot.

---

### Community’s Reactions – Let’s Build!

With close to **14,000 GitHub stars** and over **150 PRs**, the new Copilot Agent + MCP combo is described as “awesome sauce” for agentic workflows. Copilot is no longer limited to code suggestions; it can now **take actions** and **fetch information**.

For example, developers can prompt:
> "Find any markdown files in my project missing an author footer, and create a GitHub issue to track adding those."

This brings a new level of productivity, where real tasks can be delegated to Copilot—not just code snippets, but full workflows.

---

### Our AIND Take – GitHub’s MCP: Context and Workflows Reach New Heights

LLMs need timely and accurate context. GitHub’s MCP server enables tools to operate with **real-time repo data**, accessing latest issues, commits, and pull requests.

It streamlines the workflow from identifying a bug to writing a PR and conducting a review, making AI agents **workflow-aware**. A notable trend is the pairing of servers—e.g. GitHub MCP for code tasks, and Context7 for dependency management—working together to support the full SDLC.

But with great power comes the need for **reliability**: How do we ensure MCP-driven actions are accurate and match developer intent?

In a growing MCP ecosystem, GitHub’s server is poised to become one of the most trusted and widely adopted—especially with **Copilot’s open-sourcing in Visual Studio Code**. Now AI isn't just a prompt engine—it’s a developer’s assistant across the full lifecycle.

GitHub’s MCP release signals a major leap forward in AI-native development workflows.

`,
  date: "May 21, 2025",
  category: "AI Dev News",
  author: "AIND Team"
}

]


export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = posts.find(p => p.slug === params.slug)
  if (!post) return <div className="text-center py-20">Post not found</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-10">
        
      <div className="md:col-span-3">
                 <Link href="/blog" className="inline-block text-sm text-blue-600 hover:underline mb-6">
    ← Back to Blog
  </Link>
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-gray-500 text-sm mb-4">{post.date} • {post.author}</p>
        <Image src={post.image} alt={post.title} width={800} height={400} className="rounded mb-6" />
        <div className="text-gray-800 leading-relaxed whitespace-pre-line">{post.content}</div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4">Write a Comment</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Your name" className="w-full border rounded px-3 py-2" />
            <textarea placeholder="Your comment" className="w-full border rounded px-3 py-2 h-28" />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Post Comment</button>
          </form>
        </div>
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-2">Comments</h3>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <p className="font-semibold">Jane Doe</p>
              <p>Great article! Thanks for sharing.</p>
            </div>
            <div>
              <p className="font-semibold">John Smith</p>
              <p>Very informative. Will try some of these fonts!</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="space-y-10">
        <div>
          <h3 className="font-semibold text-sm mb-2">Category</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>Design</li>
            <li>Typography</li>
            <li>Inspiration</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2">Popular Tags</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="bg-gray-200 px-2 py-1 rounded">Fonts</span>
            <span className="bg-gray-200 px-2 py-1 rounded">UI</span>
            <span className="bg-gray-200 px-2 py-1 rounded">Minimal</span>
          </div>
        </div>
      </aside>
    </div>
  )
}