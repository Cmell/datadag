import React, { useEffect, useRef } from "react";
import * as monaco from "monaco-editor";

export default function CodeEditor({ value, language="python", onChange }:{
  value: string; language?: string; onChange?: (v:string)=>void
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    editorRef.current = monaco.editor.create(ref.current, {
      value, language, automaticLayout: true, fontSize: 13
    });
    const sub = editorRef.current.onDidChangeModelContent(() => {
      onChange?.(editorRef.current!.getValue());
    });
    return () => { sub.dispose(); editorRef.current?.dispose(); };
  }, []);

  useEffect(() => {
    if (editorRef.current && editorRef.current.getValue() !== value) {
      const model = editorRef.current.getModel();
      if (model) monaco.editor.getModels().forEach(m => m !== model && m.dispose());
      editorRef.current.setValue(value);
    }
  }, [value]);

  return <div style={{ height: 260, border: "1px solid #ddd", borderRadius: 8 }} ref={ref} />;
}
