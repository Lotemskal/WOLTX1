export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-input-wrapper">
      <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input
        type="text"
        placeholder="Search for restaurants or dishes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="navbar-search-input"
      />
    </div>
  );
}
