import parse from "html-react-parser";

export const loadDraftContent = (DRAFT_KEY: string) => {
    if (typeof window === "undefined") return "";

    //   if (initialData) return initialData.content || "";

    const stored = localStorage.getItem(DRAFT_KEY);
    if (!stored) return "";

    try {
        const parsed = JSON.parse(stored);
        return parse(parsed);
    } catch {
        localStorage.removeItem(DRAFT_KEY);
        return "";
    }
};
