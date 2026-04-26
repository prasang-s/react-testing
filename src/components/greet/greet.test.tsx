import { render, screen } from '@testing-library/react';
import Greet from './Greet';

describe('Greet', () => {
  test('renders correctly', () => {
    render(<Greet />);
    const textElement = screen.getByText(/hello/i);
    expect(textElement).toBeInTheDocument();
  });

  test('renders a name', () => {
    render(<Greet name={'Prasang'} />);
    const textElement = screen.getByText(/hello prasang/i);
    expect(textElement).toBeInTheDocument();
  });
});
