export const ARUN_OPEN_EVENT = "arun:open";
export const ARUN_ASK_EVENT = "arun:ask";

export function openArunChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(ARUN_OPEN_EVENT));
  }
}

// Opens the chat and immediately asks it a specific question (used by quick-action
// buttons elsewhere on the site, e.g. a "Tell me about Mystery Maze Resort" link).
export function askArun(query: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(ARUN_ASK_EVENT, { detail: query }));
  }
}
