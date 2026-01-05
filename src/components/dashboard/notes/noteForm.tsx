// "use client";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import React, { useEffect, useState } from "react";
// import { Note } from "@/types/task";

// interface NoteFormProps {
//   initialData?: Note | null;
//   onSubmit: (data: { content: string }) => void;
// }

// const NoteForm = ({ initialData, onSubmit }: NoteFormProps) => {
//   const [content, setContent] = useState<string>("");

//   useEffect(() => {
//     if (initialData) {
//       setContent(initialData.content);
//     } else {

//       setContent("");
//     }
//   }, [initialData]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit({ content });
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-4 ">
//         <Input
//           name="content"
//           type="text"
//           placeholder="Enter content"
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//         />
//         <Button>Create</Button>
//       </form>
//     </div>
//   );
// };
// export default NoteForm;

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { Note } from "@/types/task";
import RichTextEditor from "@/components/editor/richTextEditor";
import { useDebounce } from "@/hooks/useDebounce";

interface NoteFormProps {
  initialData?: Note | null;
  onSubmit: (data: { content: string }) => void;
}

const NoteForm = ({ initialData, onSubmit }: NoteFormProps) => {
  const [content, setContent] = useState("");
  const DRAFT_KEY = initialData?._id
    ? `draft:note:create:${initialData?._id}`
    : "draft:note:create";

  useEffect(() => {
    setContent(initialData?.content ?? "");
  }, [initialData]);

  useDebounce(DRAFT_KEY, 500, content);

  useEffect(() => {
    const stored = localStorage.getItem(DRAFT_KEY);

    if (stored) {
      const parsed = JSON.parse(stored);
      setContent(parsed);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ content });

    localStorage.removeItem(DRAFT_KEY);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <RichTextEditor value={content} onChange={setContent} />
      <Button
        type="submit"
        className="w-full h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
      >
        {initialData ? "Update Note" : "Save Note"}
      </Button>
    </form>
  );
};

export default NoteForm;
