import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce.js';

// Debounced search input. Whenever the debounced query changes it notifies the
// parent via onSearch. See BUG-01 below.
export default function SearchBar({ onSearch, placeholder = 'Search destinations…' }) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  // BUG: Search callback becomes stale after first render — results stop updating
  useEffect(() => {
    onSearch(debouncedQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, onSearch]);

  return (
    <div className="searchbar">
      <input
        type="text"
        value={query}
        placeholder={placeholder}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search"
      />
    </div>
  );
}
