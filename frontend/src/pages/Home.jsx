import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import BlogCard from "@/components/blog/BlogCard";
import { selectAllPosts } from "@/store/blogSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, PenLine, Sparkles } from "lucide-react";

export default function Home() {
  const posts = useSelector(selectAllPosts);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState(null);

  const allTags = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesTag = !activeTag || p.tags?.includes(activeTag);
      const haystack = (p.titleText + " " + p.content).toLowerCase();
      const matchesQuery = !query || haystack.includes(query.toLowerCase());
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto"
      data-testid="home-page"
    >
      <section className="pt-8 pb-16">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground mb-5">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>A liquid glass writing surface</span>
        </div>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter max-w-4xl">
          Write your story.
          <br />
          <span className="text-primary">Make it feel inevitable.</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Prism is a focused, beautiful editor for long-form writing. Type, format,
          drop in code, share — everything you ship lives here.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link to="/editor">
            <Button
              size="lg"
              className="rounded-full gap-2 hover:scale-[0.98] transition-transform"
              data-testid="hero-write-btn"
            >
              <PenLine className="w-4 h-4" />
              Start writing
            </Button>
          </Link>
        </div>
      </section>

      {/* Filter row */}
      <section className="mb-8 flex flex-col sm:flex-row gap-4 sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search stories…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 h-10 rounded-full glass border-0"
            data-testid="search-input"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`glass-pill transition-colors hover:text-primary ${
              !activeTag ? "ring-1 ring-primary text-primary" : ""
            }`}
            data-testid="tag-filter-all"
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t === activeTag ? null : t)}
              className={`glass-pill transition-colors hover:text-primary ${
                activeTag === t ? "ring-1 ring-primary text-primary" : ""
              }`}
              data-testid={`tag-filter-${t}`}
            >
              #{t}
            </button>
          ))}
        </div>
      </section>

      <section
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        data-testid="posts-grid"
      >
        {filtered.length === 0 ? (
          <div className="col-span-full glass p-12 text-center">
            <p className="text-muted-foreground">
              No stories yet. Be the first to{" "}
              <Link to="/editor" className="text-primary underline-link">
                write one
              </Link>
              .
            </p>
          </div>
        ) : (
          filtered.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)
        )}
      </section>
    </motion.div>
  );
}
