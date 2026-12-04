import { useEffect, useRef, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

// Search field with a debounce and a clear (X) button.
// `onSearch` receives the trimmed text, and "" right away when cleared.
export default function SearchInput({
  onSearch,
  placeholder = "Search",
  delay = 400,
  className = "w-full sm:w-[220px]",
}) {
  const [text, setText] = useState("");
  const lastSent = useRef("");
  const onSearchRef = useRef(onSearch);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => {
    const value = text.trim();
    if (value === lastSent.current) return;
    const timer = setTimeout(() => {
      lastSent.current = value;
      onSearchRef.current(value);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  const clear = () => {
    setText("");
    if (lastSent.current !== "") {
      lastSent.current = "";
      onSearchRef.current("");
    }
  };

  return (
    <div
      className={`flex h-10 items-center rounded-full border border-ink-200 bg-white px-3.5 transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 ${className}`}
    >
      <FiSearch className="mr-2 shrink-0 text-ink-400" size={16} />
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-400"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={clear}
          className="ml-2 shrink-0 text-ink-400 hover:text-ink-900"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}
