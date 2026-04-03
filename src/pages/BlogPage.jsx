import Particles from "../components/Particles";
import BlogCard from "../components/Blog";
import { BLOG_POSTS } from "../data";

export default function BlogPage() {
  return (
    <div className="pt-[72px]">
      <div
        className="py-[88px] px-10 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1A0A02,#3B1F0E)" }}
      >
        <Particles />
        <div className="relative z-[2]">
          <h1 className="font-display font-extrabold text-[52px] text-cream tracking-[-2px] mb-4">The Browni Blog</h1>
          <p className="text-[18.5px] max-w-[500px] mx-auto" style={{ color: "rgba(253,246,236,.72)" }}>
            AI insights, strategy, and implementation stories.
          </p>
        </div>
      </div>

      <section className="py-20 px-10 max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p, i) => (
            <BlogCard key={p.title} post={p} delay={i * 90} />
          ))}
        </div>
      </section>
    </div>
  );
}
