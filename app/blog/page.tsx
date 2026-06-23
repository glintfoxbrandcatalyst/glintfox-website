import React from "react"
import Link from "next/link"
import * as motion from "framer-motion/client"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Tag } from "lucide-react"
import { getAllPosts } from "@/lib/blog"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Background Subtle Cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a03_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header section */}
          <div className="flex flex-col items-center text-center mb-20 md:mb-28">
            <Badge
              variant="outline"
              className="mb-4 border-black/10 text-neutral-600 bg-white font-mono tracking-widest text-[10px] uppercase px-4 py-1.5"
            >
              INSIGHTS & INTEL
            </Badge>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-[#0A0A0A] leading-tight font-anton max-w-4xl">
              THE <span className="text-[#00BAF5]">JOURNAL</span>.
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#0A0A0A]/60 font-sans max-w-xl font-semibold leading-relaxed">
              Explore our latest thoughts on motion design, digital identity, headless architecture, and organic growth pipelines.
            </p>
          </div>

          {/* Blog Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6"
          >
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex">
                <motion.div
                  variants={cardVariants}
                  whileHover={{
                    y: -8,
                    borderColor: "#00BAF5",
                    boxShadow: "0 15px 35px -15px rgba(0, 186, 245, 0.2)",
                  }}
                  className="w-full bg-white border border-[#0a0a0a]/5 rounded-3xl p-6 transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-sm"
                >
                  <div>
                    {/* Image Frame */}
                    <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-50 border border-black/5 relative mb-6">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Meta tags */}
                    <div className="flex items-center gap-4 mb-4">
                      <Badge
                        variant="outline"
                        className="border-black/5 text-[#0a0a0a]/50 font-mono tracking-wider text-[9px] uppercase px-2.5 py-1 bg-neutral-50/50 flex items-center gap-1.5"
                      >
                        <Tag className="w-3 h-3" />
                        {post.category}
                      </Badge>
                      <span className="text-[10px] text-[#0a0a0a]/40 font-mono tracking-wider uppercase flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>

                    {/* Title & Excerpt */}
                    <h3 className="font-display font-black text-xl lg:text-2xl uppercase tracking-wide text-[#0A0A0A] group-hover:text-[#00BAF5] transition-colors duration-300 mb-3 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-[#0a0a0a]/65 text-xs sm:text-sm font-sans leading-relaxed font-medium mb-8">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Bottom Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#0a0a0a]/5">
                    <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#0a0a0a]/40 group-hover:text-[#00BAF5] transition-colors uppercase">
                      Read Article
                    </span>
                    <motion.div
                      className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center bg-neutral-50 group-hover:bg-[#00BAF5] group-hover:border-[#00BAF5] transition-all duration-300"
                    >
                      <ArrowRight className="w-4 h-4 text-[#0a0a0a]/60 group-hover:text-white transition-colors" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
