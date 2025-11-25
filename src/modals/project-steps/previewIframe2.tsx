import React from 'react';

export default function PreviewIframe2({ html, isFirstTime = false, shouldScrollToEnd = true }: { html: string, isFirstTime?: boolean, shouldScrollToEnd?: boolean }) {
    const iframeRef = React.useRef<HTMLIFrameElement>(null);
    const [iframeKey, setIframeKey] = React.useState(0);

    React.useEffect(() => {
        const iframe = iframeRef.current;
        if (!iframe) return;

        // Get iframe document
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!doc) return;

        // Check if document is empty (first load)
        const isEmpty = !doc.body || doc.body.innerHTML.trim() === '';

        if (isEmpty) {
            // First load - write directly
            doc.open();
            doc.write(html);
            doc.close();
        } else {
            // Subsequent updates - update body content only to avoid blink
            if (doc.body) {
                // Parse the new HTML to extract body content
                const parser = new DOMParser();
                const newDoc = parser.parseFromString(html, 'text/html');

                // Update head if needed (styles, scripts)
                if (newDoc.head && doc.head) {
                    doc.head.innerHTML = newDoc.head.innerHTML;
                }

                // Update body content
                if (newDoc.body) {
                    doc.body.innerHTML = newDoc.body.innerHTML;
                    // Copy body attributes
                    Array.from(newDoc.body.attributes).forEach(attr => {
                        doc.body?.setAttribute(attr.name, attr.value);
                    });
                }
            }
        }

        // Scroll to the end of the document
        if (doc.body && !isFirstTime && shouldScrollToEnd) { // Only scroll if not the first time
            doc.documentElement.scrollTop = doc.documentElement.scrollHeight;
        }
    }, [html, isFirstTime]);

    return (
        <iframe
            key={iframeKey}
            ref={iframeRef}
            style={{ width: "100%", height: "800px", border: "none" }}
        />
    );
}
