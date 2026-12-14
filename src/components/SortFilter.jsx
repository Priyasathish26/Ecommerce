// Dropdown for sorting products by price
function SortFilter({ value, onChange }) {
  return (
    <select
      className="select"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Sort by price"
    >
      <option value="default">Sort by: Featured</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
    </select>
  );
}

export default SortFilter;
