import { useReveal } from "../hooks/useReveal";

export default function BlogCard({ post, delay }) {
  const [ref, vis] = useReveal();

  return (
    <div
      ref={ref}
      className={`
    bg-white rounded-2xl overflow-hidden border border-brown-dark/[.08]
    transition-all duration-500 ease-out
    hover:-translate-y-2 hover:shadow-xl
    ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7"}
  `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="bg-[linear-gradient(135deg,#F5EDE1,#FDF6EC)] aspect-3/2 flex items-center justify-center text-5xl">
        <img
          src={post.emoji}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="inline-block bg-gold/10 rounded-full px-3 py-[4px] text-[11.5px] text-gold font-semibold mb-3">
          {post.category}
        </div>
        <h3 className="font-display font-bold text-base leading-[1.4] mb-[10px] text-brown-dark">
          {post.title}
        </h3>
        <p className="text-[13.5px] text-brown-light leading-[1.6] mb-4">
          {post.excerpt}
        </p>
        <div className="flex justify-between text-[12.5px] text-[#9B7355]">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </div>
  );
}
