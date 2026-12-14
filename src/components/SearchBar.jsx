// A controlled input: its value lives in the parent (Home) and is passed in as props
function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        placeholder="Search products by title..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search products by title"
      />
    </div>
  );
}

export default SearchBar;
