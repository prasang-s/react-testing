'use client';

import { useEffect, useState } from 'react';

export const Users = () => {
  const [users, setUsers] = useState<string[]>([]);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((users: { name: string }[]) => setUsers(users.map((u) => u.name)))
      .catch(() => setError('Error fetching users'));
  }, []);

  return (
    <div>
      <h1>Users</h1>
      {error && <p>{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  );
};
