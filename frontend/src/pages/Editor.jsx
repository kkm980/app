import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { addPost, selectPostById, updatePost } from "@/store/blogSlice";
import RichTextEditor from "@/components/editor/RichTextEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ImageUp,
  Tag as TagIcon,
  Save,
  X,
  ArrowLeft,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

const SAMPLE_COVERS = [
  "https://images.unsplash.com/photo-1622579522112-3b69c47d6427?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1622579522991-f2c1089b8fc2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwzfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1622579522120-85a1669d76b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHw0fHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwd29ya3NwYWNlJTIwZGVza3xlbnwwfHx8fDE3NzgxNDM1MDF8MA&ixlib=rb-4.1.0&q=85",
];

const stripHtml = (html) => (html || "").replace(/<[^>]+>/g, " ").trim();

export default function Editor() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const existing = useSelector(selectPostById(id));
  const fileRef = useRef(null);

  const [title, setTitle] = useState(
    existing?.title || "<h1>Your title goes here</h1>",
  );
  const [content, setContent] = useState(existing?.content || "");
  const [coverImage, setCoverImage] = useState(
    existing?.coverImage || SAMPLE_COVERS[0],
  );
  const [tags, setTags] = useState(existing?.tags || []);
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (id && !existing) {
      toast.error("Story not found");
      navigate("/", { replace: true });
    }
  }, [id, existing, navigate]);

  const onCoverPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCoverImage(ev.target.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const onPublish = () => {
    const titleText = stripHtml(title) || "Untitled";
    if (!stripHtml(content)) {
      toast.error("Add some content before publishing");
      return;
    }
    if (id && existing) {
      dispatch(
        updatePost({ id, title, titleText, content, coverImage, tags }),
      );
      toast.success("Story updated");
      navigate(`/post/${id}`);
    } else {
      const action = dispatch(
        addPost({ title, titleText, content, coverImage, tags }),
      );
      toast.success("Story published");
      navigate(`/post/${action.payload.id}`);
    }
  };

  return (
    <motion.div
      key="editor"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
      data-testid="editor-page"
    >
      {/* Top action bar */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          className="gap-2 rounded-full"
          onClick={() => navigate(-1)}
          data-testid="editor-back-btn"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <div className="flex items-center gap-2">
          {id && (
            <Button
              variant="outline"
              className="rounded-full gap-2"
              onClick={() => navigate(`/post/${id}`)}
              data-testid="editor-preview-btn"
            >
              <Eye className="w-4 h-4" /> Preview
            </Button>
          )}
          <Button
            className="rounded-full gap-2 hover:scale-[0.98] transition-transform"
            onClick={onPublish}
            data-testid="editor-publish-btn"
          >
            <Save className="w-4 h-4" />
            {id ? "Update" : "Publish"}
          </Button>
        </div>
      </div>

      {/* Cover */}
      <div
        className="glass relative overflow-hidden mb-8 group"
        data-testid="cover-area"
      >
        <div className="aspect-[21/9] w-full">
          <img
            src={coverImage}
            alt="cover"
            className="w-full h-full object-cover"
          />
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="absolute bottom-4 right-4 glass-pill !py-2 !px-3 flex items-center gap-2 hover:scale-95 transition-transform"
          data-testid="upload-cover-btn"
        >
          <ImageUp className="w-4 h-4" />
          <span className="text-xs font-medium">Change cover</span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onCoverPick}
        />
      </div>

      {/* Title editor with formatting */}
      <div className="title-editor mb-8" data-testid="title-editor-wrap">
        <RichTextEditor
          value={title}
          onChange={setTitle}
          placeholder="Your title goes here…"
          compact
          testid="title-editor"
        />
      </div>

      {/* Tags */}
      <div className="glass p-4 mb-8" data-testid="tags-area">
        <div className="flex items-center gap-2 mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <TagIcon className="w-3.5 h-3.5" /> Tags
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="rounded-full pl-3 pr-1 py-1 gap-1"
              data-testid={`tag-${t}`}
            >
              #{t}
              <button
                type="button"
                onClick={() => setTags(tags.filter((x) => x !== t))}
                className="rounded-full hover:bg-foreground/10 p-0.5"
                aria-label={`Remove ${t}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addTag();
              }
            }}
            onBlur={addTag}
            placeholder="Add a tag and press enter"
            className="h-8 w-56 text-sm border-0 bg-transparent focus-visible:ring-0"
            data-testid="tag-input"
          />
        </div>
      </div>

      {/* Body editor */}
      <div data-testid="body-editor-wrap">
        <RichTextEditor
          value={content}
          onChange={setContent}
          placeholder="Tell your story…"
          testid="body-editor"
        />
      </div>
    </motion.div>
  );
}
