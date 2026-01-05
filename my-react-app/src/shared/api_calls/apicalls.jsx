export const getPaginationData = (api, page, count) => {
  const limit = count || 5;
  if (page >= 0) api += `?page=${page}&limit=${limit}`;

  return fetch(api)
    .then((res) => res.json())
    .then((response) => response);
};

export const getData = (api) => {
  return fetch(api)
    .then((res) => res.json())
    .then((response) => response);
};

export const postData = (api, payload) => {
  const requestBody = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  };
  return fetch(api, requestBody)
    .then((res) => res.json())
    .then((response) => response);
};
