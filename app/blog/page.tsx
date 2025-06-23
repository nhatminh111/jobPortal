// app/blog/page.tsx
import Link from "next/link"
import Image from "next/image"

const posts = [
  {
    title: "30 Behavioral Interview Questions With Smart Answers",
    slug: "post-1",
    image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fcuu1aktbmd3kn6xlsbfd.png",
    excerpt: "When it comes to landing your dream job, nailing the technical questions is only half the battle. Today, most employers are just as interested in how you handle real-world challenges, work with others, and grow from experience. That’s where behavioral interview questions come in.",
    date: "May 20, 2025",
    comments: 3
  },
 {
  title: "GitHub's MCP Server: You Can Now Talk to Your Repos",
  slug: "post-2",
  image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fnbcngjowyg9k7pu5xhv4.png",
  excerpt: "GitHub’s new MCP server lets AI agents access and interact with your repos—automation meets intelligence.",
  date: "May 21, 2025",
  comments: 6
}
]

const categories = [
  "Graphics & Design", "IT & Programming", "Video & Animation",
  "Music & Audio", "Marketing", "Finance & Accounting", "Data Science"
]

const galleryImages = ["/images/blog1.jpg", "/images/blog2.jpg", "/images/blog3.jpg", "/images/blog4.jpg"]

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-10">
      {/* Sidebar */}
      <aside className="space-y-10 md:col-span-1">
        <div>
          <h3 className="text-sm font-bold mb-2">Search</h3>
          <input
            type="text"
            placeholder="Search"
            className="w-full border rounded px-3 py-2 text-sm"
          />
        </div>

        <div>
          <h3 className="text-sm font-bold mb-2">Category</h3>
          <div className="space-y-1 text-sm text-gray-700">
            {categories.map((cat, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="checkbox" id={`cat-${i}`} className="w-4 h-4" />
                <label htmlFor={`cat-${i}`}>{cat}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold mb-2">Recent Post</h3>
          <ul className="text-sm text-gray-800 space-y-2">
            {posts.map(post => (
              <li key={post.slug} className="leading-tight">
                <Link href={`/blog/${post.slug}`}>
                  <span className="block font-medium">{post.title}</span>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold mb-2">Popular Tag</h3>
          <div className="flex flex-wrap gap-2 text-sm">
            {["Design", "Programming", "Health & Care", "Motion Design", "Photography", "Politics"].map((tag, i) => (
              <span key={i} className="bg-gray-200 text-gray-700 px-2 py-1 rounded">{tag}</span>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Blog List */}
      <main className="md:col-span-3 space-y-6">
        <h1 className="text-3xl font-bold mb-6">Blog</h1>
        {posts.map(post => (
          <div key={post.slug} className="flex gap-4 p-4 border rounded hover:shadow transition">
            <Image src={post.image} alt={post.title} width={160} height={100} className="rounded object-cover" />
            <div className="flex-1 space-y-1">
              <div className="text-xs text-gray-500">{post.date} | {post.comments} Comments</div>
              <h2 className="font-semibold text-lg text-blue-600">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="text-sm text-blue-600 mt-1 inline-block">
                Read more →
              </Link>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}