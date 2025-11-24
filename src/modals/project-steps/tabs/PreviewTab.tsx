import { DesktopOutlined, MobileOutlined, TabletOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import IframeViewer from "../../../ui-components/IframeViewer";
import { Template } from "../SelectTemplateStep";

type Viewport = 'desktop' | 'tablet' | 'mobile';

const getViewportWidth = (viewport: Viewport): string => {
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

export default function PreviewTab({ templateData }: { templateData: Template | null }) {
    const [viewport, setViewport] = useState<Viewport>('desktop');

    return (
        <div style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginBottom: '16px',
                gap: '8px'
            }}>
                <Button
                    type={viewport === 'desktop' ? 'primary' : 'default'}
                    icon={<DesktopOutlined />}
                    onClick={() => setViewport('desktop')}
                >
                    Desktop
                </Button>
                <Button
                    type={viewport === 'tablet' ? 'primary' : 'default'}
                    icon={<TabletOutlined />}
                    onClick={() => setViewport('tablet')}
                >
                    Tablet
                </Button>
                <Button
                    type={viewport === 'mobile' ? 'primary' : 'default'}
                    icon={<MobileOutlined />}
                    onClick={() => setViewport('mobile')}
                >
                    Mobile
                </Button>
            </div>

            <div className="relative">
                <IframeViewer html={templateData?.html || ''} viewport={viewport} />
            </div>
        </div>


    );
}