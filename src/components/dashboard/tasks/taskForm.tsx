"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { Task, TaskStatus } from "@/types/task";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RichTextEditor from "@/components/editor/richTextEditor";
import { useDebounce } from "@/hooks/useDebounce";

interface TaskFormProps {
  initialData?: Task | null;
  onSubmit: (data: {
    title: string;
    content: string;
    status?: TaskStatus;
  }) => void;
}

const TaskForm = ({ initialData, onSubmit }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<TaskStatus>(initialData?.status ?? "todo");
  const DRAFT_KEY = initialData?._id
    ? `draft:task:create:${initialData?._id}`
    : "draft:task:create";

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title ?? "");
      setContent(initialData.content ?? "");
      setStatus(initialData.status);
    } else {
      setTitle("");
      setContent("");
    }
  }, [initialData]);

  useDebounce(DRAFT_KEY, 500, { title, content });

  useEffect(() => {
    const stored = localStorage.getItem(DRAFT_KEY);
    console.log(stored, "saved draft");
    if (stored) {
      const parsed = JSON.parse(stored);
      setTitle(parsed.title ?? "");
      setContent(parsed.content ?? "");
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, content, status });
    localStorage.removeItem(DRAFT_KEY);
  };

  // console.log(savedDraft, "checking debounce again");

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="h-12"
        required
      />

      {/* <Input
        placeholder="Task description"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="h-12"
      /> */}
      <RichTextEditor value={content} onChange={setContent} />
      {initialData && (
        <Select value={status} onValueChange={(value) => setStatus(value as TaskStatus)}>
          <SelectTrigger className="">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todo">Todo</SelectItem>
            <SelectItem value="in-progress">Pending</SelectItem>
            <SelectItem value="done">Done</SelectItem>
          </SelectContent>
        </Select>
      )}

      <Button
        type="submit"
        className="w-full h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
      >
        {initialData ? "Update Task" : "Create Task"}
      </Button>
    </form>
  );
};

export default TaskForm;
