import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { mdxComponents } from "@/components/article/mdx-components";
import { rehypeCollectHeadings, type Heading } from "@/lib/headings";

export async function renderMdx(source: string) {
  const headings: Heading[] = [];
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          [rehypeCollectHeadings, headings],
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          rehypeKatex,
        ],
      },
    },
  });

  return { content, headings };
}
