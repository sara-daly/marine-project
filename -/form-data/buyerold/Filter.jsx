import React, { useEffect, useState } from 'react';
import API from "../../services/api";
const Filter = () => {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Default');

  const fetchPhones = async () => {
    try {
      const response = await API.get('/phone'); // Replace with your API endpoint
      setData(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    fetchPhones();
  }, []);


  return (
    <>
    {(data.length === 0)? <p>No phones found.</p>:
    (
        <div>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        />
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        >
        <option value="Default">Default</option>
        <option value="A-Z">A-Z</option>
      </select>

      {data.filter((db) => {
          if (query === '') return true;
          const lowerQuery = query.toLowerCase();
          return (
              db?.title?.toLowerCase().includes(lowerQuery) ||
              db?.author?.toLowerCase().includes(lowerQuery) ||
              db?.content?.toLowerCase().includes(lowerQuery)
            );
        })
        .sort((a, b) => {
            if (sort === 'Default') return 0;
            if (sort === 'A-Z') {
                return a.title.localeCompare(b.title);
            }
            return 0;
        }).map((post) => (
            <div key={post.id} >
          <h2 >{post.title}</h2>
          <p>By {post.author}</p>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
    )}
      </>
  );
};
 
export default Filter;
