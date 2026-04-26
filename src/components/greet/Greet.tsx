import { GreetProps } from './greet.types';

export default function Greet({ name }: GreetProps) {
  const message = name ? `Hello ${name}` : 'Hello Guest';
  return <div>{message}</div>;
}
