// Dropdown that lists the categories fetched from the API
function CategoryFilter({ categories, selected, onChange }) {
  return (
    <select
      className="select"
      value={selected}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter by category"
    >
      <option value="all">All Categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
