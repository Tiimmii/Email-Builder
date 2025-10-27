// utils/emailConverter.js

/**
 * Converts modern HTML with grid layouts to email-compatible table-based HTML
 * @param {string} html - Sanitized HTML from your template
 * @returns {string} - Email-compatible HTML with tables and inline styles
 */
export const convertToEmailHTML = (html) => {
    if (!html) return '';
    
    // Create a temporary DOM parser
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Process layout containers (grid layouts)
    const layoutContainers = doc.querySelectorAll('[data-layout-container="true"]');
    
    layoutContainers.forEach(container => {
        const gridTemplateColumns = container.style.gridTemplateColumns;
        const numOfColumns = gridTemplateColumns ? gridTemplateColumns.split(' ').length : 1;
        
        // Convert grid container to table
        const tableHTML = convertGridToTable(container, numOfColumns);
        container.outerHTML = tableHTML;
    });
    
    // Process individual elements for email compatibility
    processElementsForEmail(doc);
    
    // Get the final HTML
    let finalHTML = doc.body.innerHTML;
    
    // Add email wrapper and basic styles
    finalHTML = wrapEmailTemplate(finalHTML);
    
    return finalHTML;
};

/**
 * Converts a grid layout to a table structure
 */
const convertGridToTable = (container, numOfColumns) => {
    const columns = Array.from(container.children);
    const containerStyles = getElementStyles(container);
    
    // Create table structure
    let tableHTML = `
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="${containerStyles}">
            <tr>
    `;
    
    // Calculate column widths (equal distribution for simplicity)
    const columnWidth = Math.floor(100 / numOfColumns);
    
    columns.forEach((column, index) => {
        const columnStyles = getElementStyles(column);
        const columnContent = column.innerHTML;
        
        tableHTML += `
            <td width="${columnWidth}%" valign="top" style="${columnStyles} border-collapse: collapse;">
                ${columnContent}
            </td>
        `;
    });
    
    tableHTML += `
            </tr>
        </table>
    `;
    
    return tableHTML;
};

/**
 * Processes individual elements for email compatibility
 */
const processElementsForEmail = (doc) => {
    // Process buttons
    const buttons = doc.querySelectorAll('[data-element-type="button"], button, .btn');
    buttons.forEach(button => {
        const styles = getElementStyles(button);
        const content = button.innerHTML;
        const href = button.getAttribute('href') || '#';
        
        button.outerHTML = `
            <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse: separate;">
                <tr>
                    <td align="center" style="${styles} border-radius: ${button.style.borderRadius || '0px'};">
                        <a href="${href}" target="_blank" style="${styles} text-decoration: none; display: inline-block;">
                            ${content}
                        </a>
                    </td>
                </tr>
            </table>
        `;
    });
    
    // Process images
    const images = doc.querySelectorAll('img');
    images.forEach(img => {
        const styles = getElementStyles(img);
        const src = img.getAttribute('src') || '';
        const alt = img.getAttribute('alt') || '';
        
        img.outerHTML = `
            <img src="${src}" alt="${alt}" style="${styles} border: 0; outline: none; text-decoration: none; display: block;" />
        `;
    });
    
    // Process text elements
    const textElements = doc.querySelectorAll('[data-element-type="text"], .text-element');
    textElements.forEach(text => {
        const styles = getElementStyles(text);
        text.setAttribute('style', styles + ' margin: 0; padding: 0;');
    });
    
    // Process dividers
    const dividers = doc.querySelectorAll('[data-element-type="divider"], hr');
    dividers.forEach(divider => {
        const styles = getElementStyles(divider);
        divider.outerHTML = `
            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="${styles}">
                <tr>
                    <td height="${divider.style.height || '1px'}" bgcolor="${divider.style.backgroundColor || '#cccccc'}"></td>
                </tr>
            </table>
        `;
    });
};

/**
 * Extracts computed styles from an element and converts to inline style string
 */
const getElementStyles = (element) => {
    const style = element.style;
    const computedStyle = window.getComputedStyle(element);
    
    const styleProps = {
        // Layout
        'width': style.width || computedStyle.width,
        'height': style.height || computedStyle.height,
        'margin': style.margin || computedStyle.margin,
        'padding': style.padding || computedStyle.padding,
        'display': 'block', // Force block for email compatibility
        
        // Background
        'background-color': style.backgroundColor || computedStyle.backgroundColor,
        'background': style.background || computedStyle.background,
        
        // Text
        'color': style.color || computedStyle.color,
        'font-size': style.fontSize || computedStyle.fontSize,
        'font-weight': style.fontWeight || computedStyle.fontWeight,
        'font-family': style.fontFamily || computedStyle.fontFamily || 'Arial, sans-serif',
        'text-align': style.textAlign || computedStyle.textAlign,
        'line-height': style.lineHeight || computedStyle.lineHeight,
        'text-decoration': style.textDecoration || computedStyle.textDecoration,
        
        // Border
        'border': style.border || computedStyle.border,
        'border-radius': style.borderRadius || computedStyle.borderRadius,
        
        // Additional
        'text-transform': style.textTransform || computedStyle.textTransform,
    };
    
    // Convert style object to string
    return Object.entries(styleProps)
        .filter(([_, value]) => value && value !== 'undefined' && value !== 'null')
        .map(([key, value]) => `${key}: ${value};`)
        .join(' ');
};

/**
 * Wraps the content in email-compatible template structure
 */
const wrapEmailTemplate = (content) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Template</title>
    <style type="text/css">
        /* Reset styles for email compatibility */
        .ExternalClass { width: 100%; }
        .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div { line-height: 100%; }
        body { margin: 0; padding: 0; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
        
        /* Mobile styles */
        @media screen and (max-width: 600px) {
            .email-container { width: 100% !important; }
            .mobile-full { width: 100% !important; }
            .mobile-stack { display: block !important; width: 100% !important; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff;">
    <!--[if mso]>
    <style type="text/css">
    .body-table { width: 100% !important; height: 100% !important; }
    </style>
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" class="body-table"><tr><td align="center" valign="top">
    <![endif]-->
    
    <center>
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;" class="email-container">
            <tr>
                <td align="center" valign="top" style="padding: 20px 0;">
                    ${content}
                </td>
            </tr>
        </table>
    </center>
    
    <!--[if mso]>
    </td></tr></table>
    <![endif]-->
</body>
</html>
    `.trim();
};

/**
 * Function to parse email HTML back to template layout structure
 * This allows importing existing email templates
 */
export const parseEmailToTemplateLayout = (emailHTML) => {
    // This is a simplified version - you'd need to expand this based on your exact needs
    const parser = new DOMParser();
    const doc = parser.parseFromString(emailHTML, 'text/html');
    
    const templateLayout = [];
    
    // Find tables that represent layouts
    const layoutTables = doc.querySelectorAll('table[width="100"]');
    
    layoutTables.forEach((table, index) => {
        const rows = table.querySelectorAll('tr');
        
        rows.forEach(row => {
            const columns = row.querySelectorAll('td');
            const numOfCol = columns.length;
            
            if (numOfCol > 0) {
                const layout = {
                    id: Date.now() + index,
                    type: 'column',
                    numOfCol: numOfCol,
                    columns: []
                };
                
                columns.forEach((column, colIndex) => {
                    const columnElements = extractElementsFromColumn(column);
                    layout.columns[colIndex] = columnElements;
                });
                
                templateLayout.push(layout);
            }
        });
    });
    
    return templateLayout;
};

/**
 * Extracts elements from a table column and converts to template elements
 */
const extractElementsFromColumn = (column) => {
    const elements = [];
    
    // Extract buttons
    const buttons = column.querySelectorAll('a[style*="background-color"]');
    buttons.forEach(button => {
        elements.push({
            type: 'Button',
            content: button.textContent,
            url: button.getAttribute('href'),
            style: parseStylesToObject(button.getAttribute('style'))
        });
    });
    
    // Extract images
    const images = column.querySelectorAll('img');
    images.forEach(img => {
        elements.push({
            type: 'Image',
            imageUrl: img.getAttribute('src'),
            alt: img.getAttribute('alt'),
            style: parseStylesToObject(img.getAttribute('style'))
        });
    });
    
    // Extract text
    const textElements = column.querySelectorAll('div, p, span');
    textElements.forEach(text => {
        if (text.textContent && text.textContent.trim() && 
            !text.querySelector('a, img')) { // Avoid duplicates
            elements.push({
                type: 'Text',
                textarea: text.textContent,
                style: parseStylesToObject(text.getAttribute('style'))
            });
        }
    });
    
    return elements;
};

/**
 * Parses style string to style object
 */
const parseStylesToObject = (styleString) => {
    if (!styleString) return {};
    
    const styleObject = {};
    const styles = styleString.split(';');
    
    styles.forEach(style => {
        const [property, value] = style.split(':').map(s => s.trim());
        if (property && value) {
            // Convert CSS property to camelCase
            const camelCaseProperty = property.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            styleObject[camelCaseProperty] = value;
        }
    });
    
    return styleObject;
};