import React from 'react';
import './style.css';
import { useFetch } from './customHook/useFetch';
import { usePagination } from './customHook/usePagination';
export default function App() {
  const { data, isLoading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );
  const { onPage, setOnPage, totalNoOfPage, filteredData } =
    usePagination(data,5);
  if (isLoading) return <h1>Loading......</h1>;
  if (error) return <h1>{error}</h1>;
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.body}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button
        disabled={onPage <= 1}
        onClick={() => setOnPage((pre) => pre - 1)}
      >
        Previous
      </button>
      <button
        disabled={onPage >= totalNoOfPage}
        onClick={() => setOnPage((pre) => pre + 1)}
      >
        Next
      </button>
    </div>
  );
}
