import Editor from "@monaco-editor/react";
import { Spin } from "antd";
import { forwardRef, useEffect, useState } from 'react';
import PreviewIframe2 from "../previewIframe2";

interface CodeEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    mode: string;
    minLines?: number;
    maxLines?: number;
    isLoading?: boolean;
    maxWidth?: string;
    height?: string;
    editorWidth?: string;
}

const CodeEditor = forwardRef<HTMLDivElement, CodeEditorProps>(
    (
        {
            value,
            maxWidth,
            onChange,
            mode,
            minLines,
            maxLines,
            isLoading,
            height = '600px',
            editorWidth = '50%'
        },
        ref
    ) => {
        const [editorValue, setEditorValue] = useState(value || '');

        useEffect(() => {
            // Update editor value when prop changes
            setEditorValue(value || '');
        }, [value]);

        const handleChange = (newValue: string | undefined) => {
            const val = newValue || '';
            setEditorValue(val);
            if (onChange) {
                onChange(val);
            }
        };

        return (
            <div ref={ref} className="w-full flex gap-4 flex-col sm:flex-row" style={{ height }}>
                {/* Code Editor Section */}
                <div
                    className="relative"
                    style={{ width: editorWidth }}
                >
                    <Editor
                        height="100%"
                        language={mode}
                        theme="vs-dark"
                        value={editorValue}
                        onChange={handleChange}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 13,
                            lineNumbers: 'on',
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            tabSize: 2,
                            wordWrap: 'on',
                            readOnly: isLoading,
                        }}
                    />

                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-lg">
                            <Spin size="large" />
                        </div>
                    )}
                </div>

                {/* Preview Section */}
                <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
                    <div className="h-8 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-300 flex items-center px-4">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <span className="text-xs font-medium text-gray-600 ml-2">
                                Live Preview
                            </span>
                        </div>
                    </div>
                    <PreviewIframe2
                        html={editorValue || ''}
                        isFirstTime={false}
                        shouldScrollToEnd={false}
                    />
                </div>
            </div>
        );
    }
);

CodeEditor.displayName = 'CodeEditor';

export default CodeEditor;