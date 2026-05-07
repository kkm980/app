import { useState, useRef, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code2,
  Link2,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Highlighter,
  Palette,
  Type,
  Undo2,
  Redo2,
  Minus,
  RemoveFormatting,
  Link2Off,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const FONTS = [
  { label: "Cabinet Grotesk", value: "'Cabinet Grotesk', sans-serif" },
  { label: "Work Sans", value: "'Work Sans', sans-serif" },
  { label: "JetBrains Mono", value: "'JetBrains Mono', monospace" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times", value: "'Times New Roman', serif" },
  { label: "Courier", value: "'Courier New', monospace" },
];

const COLORS = [
  "#0A0A0A",
  "#525252",
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#06B6D4",
  "#4F46E5",
  "#818CF8",
  "#A855F7",
  "#EC4899",
  "#FFFFFF",
];

const HIGHLIGHTS = [
  "#FEF3C7",
  "#FECACA",
  "#FED7AA",
  "#D9F99D",
  "#A7F3D0",
  "#BAE6FD",
  "#C7D2FE",
  "#E9D5FF",
  "#FBCFE8",
  "#E5E7EB",
];

const LINK_STYLES = [
  { label: "Default", className: "" },
  { label: "Bold", className: "font-bold" },
  { label: "Italic underline", className: "italic" },
  { label: "Pill", className: "link-pill" },
];

function ToolButton({ active, onClick, children, label, testid }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      data-active={active}
      onClick={onClick}
      title={label}
      aria-label={label}
      data-testid={testid}
      className={`h-8 w-8 p-0 rounded-md hover:bg-foreground/10 ${
        active ? "bg-foreground/10 text-primary" : ""
      }`}
    >
      {children}
    </Button>
  );
}

export default function EditorToolbar({ editor, compact = false }) {
  const [linkUrl, setLinkUrl] = useState("");
  const [linkOpen, setLinkOpen] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (linkOpen && editor) {
      const prev = editor.getAttributes("link").href || "";
      setLinkUrl(prev);
    }
  }, [linkOpen, editor]);

  if (!editor) return null;

  const setLink = (style) => {
    if (!linkUrl) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      let url = linkUrl;
      if (!/^https?:\/\//i.test(url) && !url.startsWith("mailto:")) {
        url = "https://" + url;
      }
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url, class: style?.className || null })
        .run();
    }
    setLinkOpen(false);
  };

  const onPickImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      editor.chain().focus().setImage({ src: ev.target.result }).run();
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const headingValue = editor.isActive("heading", { level: 1 })
    ? "h1"
    : editor.isActive("heading", { level: 2 })
      ? "h2"
      : editor.isActive("heading", { level: 3 })
        ? "h3"
        : "p";

  return (
    <div
      className="glass-toolbar !rounded-2xl flex flex-wrap items-center gap-1 p-2"
      data-testid="editor-toolbar"
    >
      {!compact && (
        <>
          <Select
            value={headingValue}
            onValueChange={(v) => {
              if (v === "p") editor.chain().focus().setParagraph().run();
              else
                editor
                  .chain()
                  .focus()
                  .toggleHeading({ level: parseInt(v.replace("h", ""), 10) })
                  .run();
            }}
          >
            <SelectTrigger
              className="h-8 w-[120px] rounded-md text-xs"
              data-testid="heading-select"
            >
              <SelectValue placeholder="Style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="p">Paragraph</SelectItem>
              <SelectItem value="h1">Heading 1</SelectItem>
              <SelectItem value="h2">Heading 2</SelectItem>
              <SelectItem value="h3">Heading 3</SelectItem>
            </SelectContent>
          </Select>

          <Select
            onValueChange={(v) =>
              editor.chain().focus().setFontFamily(v).run()
            }
          >
            <SelectTrigger
              className="h-8 w-[150px] rounded-md text-xs"
              data-testid="font-select"
            >
              <SelectValue placeholder="Font" />
            </SelectTrigger>
            <SelectContent>
              {FONTS.map((f) => (
                <SelectItem key={f.label} value={f.value}>
                  <span style={{ fontFamily: f.value }}>{f.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="h-6 mx-1" />
        </>
      )}

      <ToolButton
        label="Bold"
        active={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
        testid="btn-bold"
      >
        <Bold className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        label="Italic"
        active={editor.isActive("italic")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        testid="btn-italic"
      >
        <Italic className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        label="Underline"
        active={editor.isActive("underline")}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        testid="btn-underline"
      >
        <UnderlineIcon className="w-4 h-4" />
      </ToolButton>
      <ToolButton
        label="Strikethrough"
        active={editor.isActive("strike")}
        onClick={() => editor.chain().focus().toggleStrike().run()}
        testid="btn-strike"
      >
        <Strikethrough className="w-4 h-4" />
      </ToolButton>

      {/* Color */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 rounded-md hover:bg-foreground/10"
            title="Text color"
            data-testid="btn-color"
          >
            <Palette className="w-4 h-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56 p-3" align="start">
          <p className="text-xs font-semibold mb-2 text-muted-foreground">
            Text color
          </p>
          <div className="grid grid-cols-6 gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => editor.chain().focus().setColor(c).run()}
                className="w-7 h-7 rounded-md border border-border hover:scale-110 transition-transform"
                style={{ backgroundColor: c }}
                title={c}
                data-testid={`color-${c}`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-2 text-xs"
            onClick={() => editor.chain().focus().unsetColor().run()}
          >
            Reset color
          </Button>
        </PopoverContent>
      </Popover>

      {/* Highlight */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 rounded-md hover:bg-foreground/10"
            title="Highlight"
            data-testid="btn-highlight"
          >
            <Highlighter className="w-4 h-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-52 p-3" align="start">
          <p className="text-xs font-semibold mb-2 text-muted-foreground">
            Highlight
          </p>
          <div className="grid grid-cols-5 gap-2">
            {HIGHLIGHTS.map((c) => (
              <button
                key={c}
                onClick={() =>
                  editor.chain().focus().toggleHighlight({ color: c }).run()
                }
                className="w-7 h-7 rounded-md border border-border hover:scale-110 transition-transform"
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-2 text-xs"
            onClick={() => editor.chain().focus().unsetHighlight().run()}
          >
            Remove
          </Button>
        </PopoverContent>
      </Popover>

      {!compact && (
        <>
          <Separator orientation="vertical" className="h-6 mx-1" />

          <ToolButton
            label="Heading 1"
            active={editor.isActive("heading", { level: 1 })}
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            testid="btn-h1"
          >
            <Heading1 className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Heading 2"
            active={editor.isActive("heading", { level: 2 })}
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            testid="btn-h2"
          >
            <Heading2 className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Heading 3"
            active={editor.isActive("heading", { level: 3 })}
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            testid="btn-h3"
          >
            <Heading3 className="w-4 h-4" />
          </ToolButton>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <ToolButton
            label="Align left"
            active={editor.isActive({ textAlign: "left" })}
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            testid="btn-align-left"
          >
            <AlignLeft className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Align center"
            active={editor.isActive({ textAlign: "center" })}
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            testid="btn-align-center"
          >
            <AlignCenter className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Align right"
            active={editor.isActive({ textAlign: "right" })}
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
            testid="btn-align-right"
          >
            <AlignRight className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Justify"
            active={editor.isActive({ textAlign: "justify" })}
            onClick={() =>
              editor.chain().focus().setTextAlign("justify").run()
            }
            testid="btn-align-justify"
          >
            <AlignJustify className="w-4 h-4" />
          </ToolButton>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <ToolButton
            label="Bullet list"
            active={editor.isActive("bulletList")}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            testid="btn-bullet"
          >
            <List className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Ordered list"
            active={editor.isActive("orderedList")}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            testid="btn-ordered"
          >
            <ListOrdered className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Quote"
            active={editor.isActive("blockquote")}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            testid="btn-quote"
          >
            <Quote className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Code block"
            active={editor.isActive("codeBlock")}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            testid="btn-codeblock"
          >
            <Code2 className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Inline code"
            active={editor.isActive("code")}
            onClick={() => editor.chain().focus().toggleCode().run()}
            testid="btn-inline-code"
          >
            <Type className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Horizontal rule"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            testid="btn-hr"
          >
            <Minus className="w-4 h-4" />
          </ToolButton>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Image upload */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="h-8 w-8 p-0 rounded-md hover:bg-foreground/10"
            title="Insert image"
            data-testid="btn-image"
          >
            <ImageIcon className="w-4 h-4" />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onPickImage}
            className="hidden"
          />
        </>
      )}

      {/* Link */}
      <Popover open={linkOpen} onOpenChange={setLinkOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={`h-8 w-8 p-0 rounded-md hover:bg-foreground/10 ${
              editor.isActive("link") ? "bg-foreground/10 text-primary" : ""
            }`}
            title="Insert link"
            data-testid="btn-link"
          >
            <Link2 className="w-4 h-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-3" align="start">
          <p className="text-xs font-semibold mb-2 text-muted-foreground">
            Insert link
          </p>
          <Input
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
            className="h-8 text-sm"
            data-testid="link-input"
          />
          <p className="text-xs font-semibold mt-3 mb-2 text-muted-foreground">
            Style
          </p>
          <div className="flex flex-wrap gap-1">
            {LINK_STYLES.map((s) => (
              <Button
                key={s.label}
                size="sm"
                variant="outline"
                className="h-7 text-xs rounded-full"
                onClick={() => setLink(s)}
                data-testid={`link-style-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {s.label}
              </Button>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <Button
              size="sm"
              variant="ghost"
              className="flex-1 text-xs gap-1"
              onClick={() => {
                editor.chain().focus().unsetLink().run();
                setLinkOpen(false);
              }}
            >
              <Link2Off className="w-3 h-3" />
              Remove
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {!compact && (
        <>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <ToolButton
            label="Clear formatting"
            onClick={() =>
              editor.chain().focus().unsetAllMarks().clearNodes().run()
            }
            testid="btn-clear"
          >
            <RemoveFormatting className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Undo"
            onClick={() => editor.chain().focus().undo().run()}
            testid="btn-undo"
          >
            <Undo2 className="w-4 h-4" />
          </ToolButton>
          <ToolButton
            label="Redo"
            onClick={() => editor.chain().focus().redo().run()}
            testid="btn-redo"
          >
            <Redo2 className="w-4 h-4" />
          </ToolButton>
        </>
      )}
    </div>
  );
}
