// Adds "N min read" to every post. The post page shows it beside the date.
const WORDS_PER_MINUTE = 220;

export function remarkReadingTime() {
  return (tree, { data }) => {
    let words = 0;
    const walk = (node) => {
      if (node.type === 'text' || node.type === 'inlineCode') {
        words += node.value.split(/\s+/).filter(Boolean).length;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
    data.astro.frontmatter.minutesRead = `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
  };
}
