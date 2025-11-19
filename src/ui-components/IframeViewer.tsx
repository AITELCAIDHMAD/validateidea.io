import { useEffect, useRef, useState } from "react";


type ViewportType = 'mobile' | 'tablet' | 'desktop';

export default function IframeViewer({ html, viewport, maxHight }: { html: string, viewport: ViewportType, maxHight?: number }) {
    const iframeRef = useRef(null);
    const [height, setHeight] = useState(maxHight ? `${maxHight}px` : "100px");

    // Get viewport width based on device type
    const getViewportWidth = () => {
        switch (viewport) {
            case "mobile":
                return "360px";
            case "tablet":
                return "768px";
            case "desktop":
                return "100%";
            default:
                return "100%";
        }
    };

    useEffect(() => {
        const iframe: any = iframeRef.current;
        if (!iframe) return;

        const updateHeight = () => {

            if (maxHight) {
                setHeight(`${maxHight}px`);
                return;
            }
            try {
                // Check if iframe and contentWindow exist before accessing
                if (!iframe || !iframe.contentWindow) {
                    console.warn('Iframe or contentWindow not ready');
                    return;
                }

                // Get document safely
                const doc = iframe.contentDocument || iframe.contentWindow.document;
                if (!doc) {
                    console.warn('Could not access iframe document');
                    return;
                }

                // Get height with fallbacks
                const newHeight = doc.documentElement?.scrollHeight ||
                    doc.body?.scrollHeight ||
                    100; // Default fallback height
                setHeight(newHeight + "px");
            } catch (err) {
                console.error("Could not read iframe height:", err);
                // Set a default height if there's an error
                setHeight("100px");
            }
        };

        // write HTML and recalc height
        const doc = iframe.contentDocument;
        doc.open();
        doc.write(html);
        doc.close();

        // Mute all audio and video elements in the iframe
        const muteMedia = () => {
            try {
                const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                if (iframeDoc) {
                    // Mute all video elements
                    const videos = iframeDoc.querySelectorAll('video');
                    videos.forEach((video: HTMLVideoElement) => {
                        video.muted = true;
                        video.volume = 0;
                    });

                    // Mute all audio elements
                    const audios = iframeDoc.querySelectorAll('audio');
                    audios.forEach((audio: HTMLAudioElement) => {
                        audio.muted = true;
                        audio.volume = 0;
                    });
                }
            } catch (err) {
                console.error("Could not mute iframe media:", err);
            }
        };

        // update height after content loads
        iframe.onload = () => {
            updateHeight();
            muteMedia();
        };
        setTimeout(() => {
            updateHeight();
            muteMedia();
        }, 100); // fallback in case onload misses

        // optional: recalc if window resizes
        window.addEventListener("resize", updateHeight);
        return () => window.removeEventListener("resize", updateHeight);
    }, [html, viewport]); // Added viewport dependency to re-render when it changes

    return (
        <div id="iframe-viewer-container" data-viewport={viewport} style={{ width: getViewportWidth(), height: height, margin: "0 auto" }}>
            <iframe
                id="iframe-viewer"
                ref={iframeRef}
                title="Preview"
                style={{
                    width: getViewportWidth(),
                    height,
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    overflow: "hidden",
                    backgroundColor: "white",
                    transition: "height 0.2s ease",
                    margin: "0 auto",
                    display: "block"
                }}
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-downloads allow-presentation allow-top-navigation allow-pointer-lock"
            />
        </div>
    );
}
