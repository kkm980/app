import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deletePost, selectPostById } from "@/store/blogSlice";
import { toast } from "sonner";

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

export default function PostView() {
  const { id } = useParams();
  const post = useSelector(selectPostById(id));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!post) {
      toast.error("Story not found");
      navigate("/", { replace: true });
    }
  }, [post, navigate]);

  if (!post) return null;

  return (
    <motion.article
      key="post"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto"
      data-testid="post-view"
    >
      <div className="flex items-center justify-between mb-8">
        <Link to="/">
          <Button
            variant="ghost"
            className="gap-2 rounded-full"
            data-testid="back-to-feed"
          >
            <ArrowLeft className="w-4 h-4" /> Feed
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="rounded-full gap-2"
            onClick={() => navigate(`/editor/${post.id}`)}
            data-testid="post-edit-btn"
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                className="rounded-full gap-2 hover:text-destructive"
                data-testid="post-delete-btn"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this story?</AlertDialogTitle>
                <AlertDialogDescription>
                  "{post.titleText}" will be permanently removed.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => {
                    dispatch(deletePost(post.id));
                    toast.success("Story deleted");
                    navigate("/");
                  }}
                  data-testid="confirm-post-delete"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="glass overflow-hidden mb-10">
        <img
          src={post.coverImage}
          alt={post.titleText}
          className="w-full aspect-[21/9] object-cover"
        />
      </div>

      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
        <span>{formatDate(post.createdAt)}</span>
        <span>·</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" /> {post.readingTime} min read
        </span>
      </div>

      <div
        className="font-display"
        dangerouslySetInnerHTML={{ __html: post.title }}
      />

      <div className="flex flex-wrap gap-2 mt-4 mb-10">
        {post.tags?.map((t) => (
          <span key={t} className="glass-pill" data-testid={`view-tag-${t}`}>
            #{t}
          </span>
        ))}
      </div>

      <div
        className="read-prose"
        dangerouslySetInnerHTML={{ __html: post.content }}
        data-testid="post-content"
      />

      <div className="mt-16 glass p-8 text-center">
        <p className="text-sm text-muted-foreground mb-4">Enjoyed this piece?</p>
        <Link to="/editor">
          <Button
            className="rounded-full hover:scale-[0.98] transition-transform"
            data-testid="cta-write-yours"
          >
            Write your own
          </Button>
        </Link>
      </div>
    </motion.article>
  );
}
