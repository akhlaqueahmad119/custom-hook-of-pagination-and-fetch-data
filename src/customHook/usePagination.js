import React from 'react';

export const usePagination = (data, perPageData = 5) => {
  const [onPage, setOnPage] = React.useState(1);

  const totalNoOfPage = Math.ceil(data.length / perPageData);
  let firstIndex = (onPage - 1) * perPageData;
  let lastIndex = firstIndex + perPageData;
  const filteredData = data.slice(firstIndex, lastIndex);

  return {
    onPage,
    setOnPage,
    totalNoOfPage,
    filteredData,
  };
};
