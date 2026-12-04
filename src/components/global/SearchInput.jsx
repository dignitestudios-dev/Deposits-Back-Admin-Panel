import { useEffect, useRef, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

// Search field with a debounce and a clear (X) button.
// `onSearch` receives the trimmed text, and "" right away when cleared.
export default function SearchInput({
  onSearch,
  placeholder = "Search",
  delay = 400,
  className = "w-[180px]",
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
      className={`flex items-center bg-[#F6F6F6] rounded-full px-4 py-2 h-10 ${className}`}
    >
      <FiSearch className="text-[#BDBDBD] mr-2 shrink-0" size={18} />
      <input
        type="text"
        placeholder={placeholder}
        className="bg-transparent outline-none text-[16px] w-full font-[400]"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={clear}
          className="ml-2 shrink-0 text-[#8C8C8C] hover:text-[#181818]"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}
