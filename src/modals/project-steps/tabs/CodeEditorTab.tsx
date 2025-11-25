import { beautifyHTML } from "../../../helper/helper-front-end";
import { Template } from "../SelectTemplateStep";
import CodeEditor from "./CodeEditor.tsx";

export default function CodeEditorTab({ templateData, onDataChange }: { templateData: Template | null, onDataChange: (data: Template) => void }) {
    return (
        <div style={{ padding: '' }}>

            <CodeEditor value={templateData?.html || ''} mode="html" onChange={(value) => {
                console.log(value);
                onDataChange({ ...templateData, html: beautifyHTML(value) } as Template);
            }} />
        </div>
    );
}