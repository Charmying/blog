export interface Heading {
  id: string;
  text: string;
}

interface HtmlNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: { id?: string };
  children?: HtmlNode[];
}

function getText(node: HtmlNode): string {
  return node.value ?? node.children?.map(getText).join("") ?? "";
}

/** Rehype plugin that adds every h2 to `headings`. Use it after rehype-slug, which sets the ids. */
export function rehypeCollectHeadings(headings: Heading[]) {
  return (tree: HtmlNode) => {
    for (const node of tree.children ?? []) {
      if (node.tagName === "h2" && node.properties?.id) headings.push({ id: node.properties.id, text: getText(node) });
    }
  };
}
