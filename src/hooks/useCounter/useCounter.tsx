import { useState } from 'react';
import { UseCounterProps } from './useCounter.types';

export const useCounter = ({ initialCount = 0 }: UseCounterProps = {}) => {
  const [count, setCount] = useState(initialCount);
  const increment = () => setCount((curr) => curr + 1);
  const decrement = () => setCount((curr) => curr - 1);

  return { count, increment, decrement };
};
