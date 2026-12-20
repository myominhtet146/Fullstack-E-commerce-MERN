import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "../ui/button";

import { Bold, Italic, List, ListOrdered } from "lucide-react";
import { useEffect } from "react";

interface TiptapProps {
  value: string;
  onChange: (value: string) => void;
}

function Tiptap({ value, onChange }: TiptapProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value || "",
    immediatelyRender: false,

    editorProps: {
      attributes: {
        class: "tiptap-content w-full px-4 py-3 outline-none",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

    useEffect(() => {
    if (!editor) return;

    const currentContent = editor.getHTML();

    if (editor && value !== currentContent) {
     editor.commands.setContent(value || "",{
      emitUpdate : false
     })
    }
  }, [editor, value]);


  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm mt-1">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 p-2">
        <Button
          type="button"
          variant={editor.isActive("bold") ? "default" : "outline" }
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="flex h-9 w-9 items-center justify-center rounded-md"
        >
          <Bold size={17} />
        </Button>

        <Button
          type="button"
          variant={editor.isActive("italic") ? "default" : "outline" }
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="flex h-9 w-9 items-center justify-center rounded-md"
        >
          <Italic size={17} />
        </Button>

        <Button
          type="button"
          variant={editor.isActive("bulletList") ? "default" : "outline" }
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className="flex h-9 w-9 items-center justify-center rounded-md"
        >
          <List size={17} />
        </Button>

        <Button
          type="button"
          variant={editor.isActive("orderedList") ? "default" : "outline" }
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className="flex h-9 w-9 items-center justify-center rounded-md"
        >
          <ListOrdered size={17} />
        </Button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

export default Tiptap;
