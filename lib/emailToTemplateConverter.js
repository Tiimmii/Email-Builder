import * as cheerio from "cheerio";

/**
 * Converts email-safe HTML <table>/<td> structure back into templateLayout JSON
 * @param {string} htmlString - The full HTML email string
 * @returns {Array} templateLayout
 */
export const convertEmailHTMLToTemplateLayout = (htmlString) => {
  const $ = cheerio.load(htmlString);

  const templateLayout = [];

  // Loop through main email sections (each top-level <table> with a <tr><td><table> inside)
  $("table[role='presentation']").each((_, tableEl) => {
    const table = $(tableEl);
    const rows = table.find("> tbody > tr");

    // Each row represents a layout section (1 or more columns)
    rows.each((_, rowEl) => {
      const row = $(rowEl);
      const cells = row.find("> td");
      const numOfCol = cells.length;
      if (numOfCol === 0) return;

      const columns = [];

      cells.each((_, tdEl) => {
        const td = $(tdEl);
        const elements = [];

        // Parse child nodes inside each td
        td.children().each((_, el) => {
          const node = $(el);
          const tag = el.tagName?.toLowerCase();

          if (tag === "p") {
            elements.push({
              type: "Text",
              textarea: node.text().trim(),
              style: extractInlineStyles(node),
            });
          }

          else if (tag === "img") {
            const src = node.attr("src");
            elements.push({
              type: "Image",
              url: src,
              alt: node.attr("alt") || "",
              style: extractInlineStyles(node),
            });
          }

          else if (tag === "a") {
            const style = extractInlineStyles(node);
            const text = node.text().trim();
            const href = node.attr("href") || "#";

            elements.push({
              type: "Button",
              content: text,
              url: href,
              style,
            });
          }

          else if (tag === "hr") {
            elements.push({
              type: "Divider",
              style: extractInlineStyles(node),
            });
          }
        });

        columns.push(elements);
      });

      // Push layout section
      templateLayout.push({
        numOfCol,
        columns,
      });
    });
  });

  return templateLayout;
};

/**
 * Helper to extract inline CSS style string into object
 */
function extractInlineStyles(node) {
  const styleAttr = node.attr("style");
  if (!styleAttr) return {};

  const styles = {};
  styleAttr.split(";").forEach((rule) => {
    const [key, value] = rule.split(":");
    if (key && value) {
      styles[key.trim()] = value.trim();
    }
  });
  return styles;
}
