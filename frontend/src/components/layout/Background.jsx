import { useSelector } from "react-redux";
import { selectTheme } from "@/store/themeSlice";
import { motion, AnimatePresence } from "framer-motion";

const DARK_BG =
  "https://static.prod-images.emergentagent.com/jobs/23c02827-a91f-4f96-a828-02fa872ea72f/images/6a26b7a342153f836914efbb4e016d1015c36765c98a5a9eb475159c86dc019e.png";
const LIGHT_BG =
  "https://static.prod-images.emergentagent.com/jobs/23c02827-a91f-4f96-a828-02fa872ea72f/images/f2b433a5d19b2b66c48eeacdf7903de2014bccfcce95525e55e48d324cdb3a6c.png";

export default function Background() {
  const mode = useSelector(selectTheme);
  const url = mode === "dark" ? DARK_BG : LIGHT_BG;
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      data-testid="page-background"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${url})` }}
        />
      </AnimatePresence>
      {/* subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />
    </div>
  );
}
