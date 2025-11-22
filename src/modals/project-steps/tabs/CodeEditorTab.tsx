import { Template } from "../SelectTemplateStep";
import CodeEditor from "./CodeEditor.tsx";

export default function CodeEditorTab({ templateData, onDataChange }: { templateData: Template | null, onDataChange: (data: Template) => void }) {
    return (
        <div style={{ padding: '20px' }}>

            <CodeEditor value={templateData?.html || ''} mode="html" onChange={(value) => {
                console.log(value);
                onDataChange({ ...templateData, html: value } as Template);
            }} />
        </div>
    );
}