import IframeViewer from "../../../ui-components/IframeViewer";
import { Template } from "../SelectTemplateStep";

export default function PreviewTab({ templateData }: { templateData: Template | null }) {
    return (
        <div style={{ padding: '20px', height: '100%' }}>
            <IframeViewer html={templateData?.html || ''} viewport="desktop" />
        </div>
    );
}