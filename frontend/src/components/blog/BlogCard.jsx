import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { Clock, Pencil, Trash2, ArrowUpRight } from "lucide-react";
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
import { deletePost } from "@/store/blogSlice";
import { toast } from "sonner";

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

const stripHtml = (html) => (html || "").replace(/<[^>]+>/g, " ").trim();

export default function BlogCard({ post, index = 0 }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const excerpt = stripHtml(post.content).slice(0, 140);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="glass overflow-hidden flex flex-col group"
      data-testid={`blog-card-${post.id}`}
    >
      <Link to={`/post/${post.id}`} className="block relative aspect-[16/10] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.titleText}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {post.tags?.slice(0, 3).map((t) => (
            <span key={t} className="glass-pill text-foreground/90">
              {t}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{formatDate(post.createdAt)}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {post.readingTime} min
          </span>
        </div>

        <Link to={`/post/${post.id}`} className="block">
          <h3
            className="font-display text-2xl font-bold leading-tight tracking-tight group-hover:text-primary transition-colors line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title }}
          />
        </Link>

        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-3">{excerpt}</p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <Link
            to={`/post/${post.id}`}
            className="text-sm font-medium text-primary inline-flex items-center gap-1 underline-link"
            data-testid={`read-more-${post.id}`}
          >
            Read story
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 rounded-full"
              onClick={() => navigate(`/editor/${post.id}`)}
              aria-label="Edit"
              data-testid={`edit-post-${post.id}`}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 rounded-full hover:text-destructive"
                  aria-label="Delete"
                  data-testid={`delete-post-${post.id}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this story?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently remove "{post.titleText}". This
                    action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-testid="cancel-delete">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => {
                      dispatch(deletePost(post.id));
                      toast.success("Story deleted");
                    }}
                    data-testid="confirm-delete"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
