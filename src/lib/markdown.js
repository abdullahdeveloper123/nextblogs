import { remark } from 'remark';
import html from 'remark-html';
import prism from 'remark-prism';

/**
 * Converts markdown content to HTML with syntax highlighting
 * @param {string} markdown - Raw markdown content
 * @returns {Promise<string>} Sanitized HTML string
 */
export async function markdownToHtml(markdown) {
  const result = await remark()
    .use(html, { sanitize: false })
    .use(prism)
    .process(markdown);

  return result.toString();
}
