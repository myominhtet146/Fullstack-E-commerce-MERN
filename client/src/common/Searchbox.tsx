import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";


function Searchbox() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(keyword.trim()){
      navigate(`/products/filter?keyword=${encodeURIComponent(keyword)}`)
    }
    setKeyword("")

  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="relative w-full"
    >
      <input
        type="search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search products here..."
        aria-label="Search products"
        className="w-full rounded-full border border-gray-300
          bg-gray-100 py-2.5 pl-4 pr-12 text-sm text-black
          placeholder:text-gray-500 outline-none transition
          focus:border-white focus:bg-white focus:ring-2
          focus:ring-gray-400"
      />

      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 top-1/2 flex h-9 w-9
          -translate-y-1/2 items-center justify-center
          rounded-full text-gray-700 transition
          hover:bg-gray-200 focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-gray-500"
      >
        <Search size={19} />
      </button>
    </form>
  );
}

export default Searchbox;
