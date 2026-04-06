import { codeToHtml } from "shiki";

interface CodeBlockProps {
  code: string;
  lang?: string;
}

export async function CodeBlock({ code, lang = "typescript" }: CodeBlockProps) {
  const html = await codeToHtml(code.trim(), {
    lang,
    theme: "github-dark",
  });
  return (
    <div
      className="shiki-block not-prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
