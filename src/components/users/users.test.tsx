import { render, screen } from '@testing-library/react';
import { Users } from './Users';

const mockUsers = [{ name: 'Alice' }, { name: 'Bruce' }, { name: 'Diana' }];

describe('Users', () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockUsers),
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('renders correctly', async () => {
    render(<Users />);
    const textElement = screen.getByText('Users');
    expect(textElement).toBeInTheDocument();
    await screen.findAllByRole('listitem'); // to avoid warning
  });

  test('renders list of users', async () => {
    render(<Users />);
    const users = await screen.findAllByRole('listitem');
    expect(users).toHaveLength(3);
  });

  test('renders error', async () => {
    global.fetch = jest.fn().mockRejectedValueOnce(new Error());

    render(<Users />);
    const errorElement = await screen.findByText(/error fetching users/i);
    expect(errorElement).toBeInTheDocument();
  });
});
