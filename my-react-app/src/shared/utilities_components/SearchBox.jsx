import { useState } from 'react';

function SearchBox() {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Search:', query);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type='text'
        placeholder='Search...'
        value={query}
        onChange={handleChange}
        style={styles.input}
      />
    </form>
  );
}

const styles = {
  form: {
    width: '100%',
    // maxWidth: 400,
    margin: '0 auto',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 9999, // full rounded corners
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: 16,
    boxSizing: 'border-box',
  },
};

export default SearchBox;
