import { useEffect, useRef, useState } from "react";


type ViewportType = 'mobile' | 'tablet' | 'desktop';

export default function IframeViewer({ html, viewport, maxHeight }: { html: string, viewport: ViewportType, maxHeight?: number }) {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [height, setHeight] = useState(maxHeight ? `${maxHeight}px` : "100px");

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
        const iframe = iframeRef.current;
        if (!iframe) return;

        const updateHeight = () => {
            if (maxHeight) {
                setHeight(`${maxHeight}px`);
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

        // Mute all audio and video elements in the iframe
        const muteMedia = () => {
            try {
                const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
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

        // Write HTML to iframe
        const writeContent = () => {
            try {
                const doc = iframe.contentDocument || iframe.contentWindow?.document;
                if (!doc) {
                    console.warn('Could not access iframe contentDocument');
                    return;
                }

                // Write the HTML content
                doc.open();
                doc.write(html);
                doc.close();

                // Inject x-cloak CSS immediately after writing content
                const style = doc.createElement('style');
                style.textContent = '[x-cloak] { display: none !important; }';
                doc.head?.insertBefore(style, doc.head.firstChild);

                // Update height and mute media after content loads
                const handleLoad = () => {
                    updateHeight();
                    muteMedia();
                };

                // Use both onload and a timeout as fallback
                iframe.onload = handleLoad;

                // Fallback to update height after a short delay
                setTimeout(() => {
                    updateHeight();
                    muteMedia();
                }, 100);
            } catch (err) {
                console.error("Error writing to iframe:", err);
            }
        };

        // Small delay to ensure iframe is ready
        setTimeout(() => {
            writeContent();
        }, 0);

        // optional: recalc if window resizes
        window.addEventListener("resize", updateHeight);
        return () => window.removeEventListener("resize", updateHeight);
    }, [html, viewport, maxHeight]); // Added maxHeight to dependencies

    return (
        <div
            id="iframe-viewer-container"
            data-viewport={viewport}
            style={{
                width: getViewportWidth(),
                height: height,
                margin: "0 auto",
                position: "relative",
                paddingTop: "40px"
            }}
        >
            {/* Window control buttons */}
            <div
                style={{
                    position: "absolute",
                    top: "48px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: getViewportWidth(),
                    height: "32px",
                    backgroundColor: "#f5f5f5",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: "12px",
                    gap: "8px",
                    borderBottom: "1px solid #e0e0e0",
                    zIndex: 1
                }}
            >
                <div
                    style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#ff5f56",
                        cursor: "pointer"
                    }}
                    title="Close"
                />
                <div
                    style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#ffbd2e",
                        cursor: "pointer"
                    }}
                    title="Minimize"
                />
                <div
                    style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#27c93f",
                        cursor: "pointer"
                    }}
                    title="Maximize"
                />
            </div>

            <iframe
                id="iframe-viewer"
                ref={iframeRef}
                title="Preview"
                style={{
                    width: getViewportWidth(),
                    height,
                    border: "1px solid #e0e0e0",
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "white",
                    transition: "height 0.3s ease, box-shadow 0.3s ease",
                    margin: "0 auto",
                    display: "block",
                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
                    marginTop: "32px"
                }}
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-downloads allow-presentation allow-top-navigation allow-pointer-lock"
            />
        </div>
    );
}
