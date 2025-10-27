import DOMPurify from "dompurify";

/**
 * Clean extracted HTML for email use.
 * - removes editor UI
 * - removes event handlers
 * - strips data attributes
 * - returns safe HTML
 */
export const sanitizeEmailHTML = (rawHTML) => {
    if (typeof window === "undefined" || !rawHTML) return "";

    // Parse the HTML string into a document
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHTML, "text/html");

    // --- Remove "Drop element here" & similar spans ---
    doc.querySelectorAll("span").forEach((el) => {
        const text = el.textContent?.trim() || "";
        if (
            text.includes("Drop element here") ||
            text.includes("Cannot drop column here")
        ) {
            el.remove();
        }
    });

    // --- Remove control buttons (trash, arrow up/down, etc.) ---
    doc.querySelectorAll("div").forEach((el) => {
        const classes = Array.from(el.classList);
        const isControl =
            classes.some((cls) => cls.includes("layout-config" || ":hover"))
        // el.innerHTML.includes("layout-config")
        if (isControl) el.remove();
    });

    doc.querySelectorAll("*").forEach((el) => {
        const classList = Array.from(el.classList);
        const filteredClasses = classList.filter(
            (cls) =>
                // !cls.startsWith("border") && // removes "border", "border-blue-400" etc.
                !cls.includes("border-") &&
                !cls === ("border")
        );
        el.className = filteredClasses.join(" ");
    });

    // // --- Remove inline border styles ---
    // doc.querySelectorAll("[style]").forEach((el) => {
    //     const style = el.getAttribute("style");
    //     if (style) {
    //         const cleanedStyle = style
    //             .split(";")
    //             .filter(
    //                 (rule) =>
    //                     !rule.trim().startsWith("border") && // border, border-top, border-left etc.
    //                     !rule.trim().includes("border")
    //             )
    //             .join(";");

    //         if (cleanedStyle.trim()) el.setAttribute("style", cleanedStyle);
    //         else el.removeAttribute("style");
    //     }
    // });

    // // --- Remove event & data-* attributes ---
    doc.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
            if (attr.name.startsWith("on")) el.removeAttribute(attr.name);
            if (attr.name.startsWith("data-")) el.removeAttribute(attr.name);
        });
    });

    // --- Sanitize final HTML ---
    // const clean = DOMPurify.sanitize(doc.body.innerHTML, {
    //     // ALLOWED_TAGS: [
    //     //   "div", "table", "tr", "td", "p", "span", "a", "img",
    //     //   "br", "b", "strong", "em", "u", "h1", "h2", "h3", "h4", "button"
    //     // ],
    //     // ALLOWED_ATTR: ["href", "src", "alt", "width", "height", "style", "align"],
    //     ALLOWED_TAGS: null, // allow all
    //     ALLOWED_ATTR: null,
    // });

    const clean = DOMPurify.sanitize(doc.body.innerHTML);

    return clean;
};
