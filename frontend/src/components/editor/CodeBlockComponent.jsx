import { NodeViewContent, NodeViewWrapper } from "@tiptap/react";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

const LANGS = [
  "plaintext",
  "javascript",
  "typescript",
  "jsx",
  "tsx",
  "python",
  "java",
  "c",
  "cpp",
  "csharp",
  "go",
  "rust",
  "ruby",
  "php",
  "html",
  "css",
  "scss",
  "json",
  "yaml",
  "bash",
  "shell",
  "sql",
  "markdown",
];

export default function CodeBlockComponent({ node, updateAttributes, extension }) {
  const [copied, setCopied] = useState(false);
  const language = node.attrs.language || extension.options.defaultLanguage;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(node.textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // ignore
    }
  };

  return (
    <NodeViewWrapper className="relative my-4 group" data-testid="code-block">
      <div className="absolute top-2 right-2 flex items-center gap-2 opacity-90">
        <select
          contentEditable={false}
          value={language}
          onChange={(e) => updateAttributes({ language: e.target.value })}
          className="text-xs bg-black/50 text-white border border-white/10 rounded-md px-2 py-1 focus:outline-none hover:bg-black/70 cursor-pointer"
          data-testid="code-lang-select"
        >
          {LANGS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <button
          type="button"
          contentEditable={false}
          onClick={onCopy}
          className="text-xs bg-black/50 text-white border border-white/10 rounded-md px-2 py-1 flex items-center gap-1 hover:bg-black/70 transition-colors"
          data-testid="code-copy-btn"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" /> Copy
            </>
          )}
        </button>
      </div>
      <pre>
        <NodeViewContent as="code" className={`language-${language}`} />
      </pre>
    </NodeViewWrapper>
  );
}
