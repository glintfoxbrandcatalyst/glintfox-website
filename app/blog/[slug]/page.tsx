import React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowLeft, Calendar, User, Tag, ArrowRight } from "lucide-react"
import { getPostBySlug, getAllPosts } from "@/lib/blog"
import * as motion from "framer-motion/client"
import { Badge } from "@/components/ui/badge"
import BlogContentReveal from "@/components/BlogContentReveal"

interface SingleBlogPageProps {
  params: Promise<{ slug: string }>
}

export default async function SingleBlogPage({ params }: SingleBlogPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = getAllPosts()
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#00BAF5]/30 selection:text-[#0A0A0A] overflow-x-clip">
      {/* Background Subtle Cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a03_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Back Button */}
          <div className="mb-8 md:mb-12">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#0a0a0a]/60 hover:text-[#00BAF5] transition-colors uppercase group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Journal
            </Link>
          </div>

          {/* Header Section */}
          <div className="flex flex-col mb-12 md:mb-20">
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <Badge
                variant="outline"
                className="border-black/10 text-[#0a0a0a]/70 font-mono tracking-wider text-[10px] uppercase px-3 py-1.5 bg-white flex items-center gap-1.5"
              >
                <Tag className="w-3.5 h-3.5" />
                {post.category}
              </Badge>
              <span className="text-[11px] text-[#0a0a0a]/50 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="text-[11px] text-[#0a0a0a]/50 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#0A0A0A] leading-[1.1] font-anton max-w-5xl mb-6">
              {post.title}
            </h1>
            
            <p className="text-lg md:text-xl text-[#0a0a0a]/70 font-sans font-medium max-w-3xl leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {/* Featured Image */}
          <div className="w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden bg-neutral-100 border border-black/5 relative mb-16 md:mb-24 shadow-sm">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Area */}
          <div className="max-w-3xl mx-auto mb-24 md:mb-32">
            <BlogContentReveal>
              <div className="prose prose-neutral prose-lg prose-headings:font-display prose-headings:font-black prose-headings:uppercase prose-headings:tracking-wide prose-h2:text-3xl prose-h3:text-2xl prose-a:text-[#00BAF5] hover:prose-a:text-[#0089b5] prose-img:rounded-2xl max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {post.content}
                </ReactMarkdown>
              </div>
            </BlogContentReveal>
          </div>

          {/* Related Posts Section */}
          {relatedPosts.length > 0 && (
            <div className="border-t border-[#0a0a0a]/10 pt-16 md:pt-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-[#0A0A0A] font-anton">
                    More <span className="text-[#00BAF5]">Insights</span>
                  </h3>
                  <p className="mt-2 text-sm text-[#0a0a0a]/60 font-sans font-semibold">
                    Continue reading our latest publications.
                  </p>
                </div>
                <Link 
                  href="/blog"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#0a0a0a] hover:text-[#00BAF5] transition-colors uppercase group"
                >
                  View All Posts
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`} className="group flex">
                    <motion.div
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
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        {/* Title & Excerpt */}
                        <h4 className="font-display font-black text-lg uppercase tracking-wide text-[#0A0A0A] group-hover:text-[#00BAF5] transition-colors duration-300 mb-2 leading-snug">
                          {relatedPost.title}
                        </h4>
                        <p className="text-[#0a0a0a]/65 text-xs font-sans leading-relaxed font-medium mb-6 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                      </div>

                      {/* Bottom Action */}
                      <div className="flex items-center justify-between pt-4 border-t border-[#0a0a0a]/5">
                        <span className="text-[10px] font-bold tracking-widest text-[#0a0a0a]/40 group-hover:text-[#00BAF5] transition-colors uppercase">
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
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
