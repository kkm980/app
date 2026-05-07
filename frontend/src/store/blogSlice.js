import { createSlice, nanoid } from "@reduxjs/toolkit";

const SAMPLE_COVERS = [
  "https://images.unsplash.com/photo-1622579522112-3b69c47d6427?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1622579522991-f2c1089b8fc2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwzfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1622579522120-85a1669d76b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHw0fHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
];

const calcReadingTime = (html) => {
  if (!html) return 1;
  const text = html.replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const stripHtml = (html) => (html || "").replace(/<[^>]+>/g, " ").trim();

const seedPosts = [
  {
    id: nanoid(),
    title:
      '<h1><span style="color: #818CF8">Crafting</span> a Liquid Glass Editor</h1>',
    titleText: "Crafting a Liquid Glass Editor",
    content:
      '<p>Welcome to <strong>Prism</strong> — a beautifully crafted writing surface that blends Swiss typography with the 2026 liquid glass aesthetic. Every line you type floats over a soft mesh, every formatting choice feels deliberate.</p><p>Use the floating toolbar to change <em>fonts</em>, <span style="color:#4F46E5"><strong>colors</strong></span>, and <mark data-color="#FEF3C7" style="background-color: #FEF3C7; color: inherit">highlights</mark>. Drop in code with one click:</p><pre><code class="language-javascript">const greet = (name) => `Hello, ${name}!`;\ngreet("writer");</code></pre><p>Insert <a target="_blank" rel="noopener noreferrer nofollow" href="https://tiptap.dev">links with style</a>, embed images, and ship it.</p>',
    coverImage: SAMPLE_COVERS[0],
    tags: ["design", "editor", "glassmorphism"],
    readingTime: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: nanoid(),
    title: "<h1>The Quiet Power of <em>Slow</em> Writing</h1>",
    titleText: "The Quiet Power of Slow Writing",
    content:
      "<p>There is a kind of clarity that only emerges when you give your words room to breathe. In a world of infinite scroll, slow writing is a rebellion.</p><blockquote><p>Write drunk, edit sober — but always write with intent.</p></blockquote><p>Below is a small JavaScript snippet to remind you to take breaks:</p><pre><code class=\"language-javascript\">setInterval(() => console.log('breathe'), 60_000);</code></pre>",
    coverImage: SAMPLE_COVERS[1],
    tags: ["writing", "craft"],
    readingTime: 3,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: nanoid(),
    title: "<h1>Designing for <span style=\"color: #4F46E5\">Focus</span></h1>",
    titleText: "Designing for Focus",
    content:
      "<p>Great editors disappear. They make the page feel like paper. They let your <strong>thinking</strong> stay center stage.</p><ul><li>Reduce visual noise</li><li>Use generous whitespace</li><li>Make formatting tactile</li></ul>",
    coverImage: SAMPLE_COVERS[2],
    tags: ["focus", "ux"],
    readingTime: 2,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];

const initialState = {
  posts: seedPosts,
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    addPost: {
      reducer(state, action) {
        state.posts.unshift(action.payload);
      },
      prepare({ title, titleText, content, coverImage, tags }) {
        return {
          payload: {
            id: nanoid(),
            title: title || "<h1>Untitled</h1>",
            titleText: titleText || stripHtml(title) || "Untitled",
            content: content || "",
            coverImage: coverImage || SAMPLE_COVERS[0],
            tags: tags || [],
            readingTime: calcReadingTime(content),
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updatePost(state, action) {
      const { id, title, titleText, content, coverImage, tags } =
        action.payload;
      const idx = state.posts.findIndex((p) => p.id === id);
      if (idx !== -1) {
        const post = state.posts[idx];
        post.title = title ?? post.title;
        post.titleText = titleText ?? stripHtml(title) ?? post.titleText;
        post.content = content ?? post.content;
        post.coverImage = coverImage ?? post.coverImage;
        post.tags = tags ?? post.tags;
        post.readingTime = calcReadingTime(content ?? post.content);
      }
    },
    deletePost(state, action) {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },
  },
});

export const { addPost, updatePost, deletePost } = blogSlice.actions;
export const selectAllPosts = (state) => state.blog.posts;
export const selectPostById = (id) => (state) =>
  state.blog.posts.find((p) => p.id === id);
export default blogSlice.reducer;
