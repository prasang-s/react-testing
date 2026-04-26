import { render, screen } from '../../test-utils';
import MuiMode from './MuiMode';

describe('MuiMode', () => {
  test('renders correctly', () => {
    // render(<MuiMode />, {
    //   wrapper: AppProviders,
    // });

    render(<MuiMode />);

    const headingEl = screen.getByRole('heading');
    expect(headingEl).toHaveTextContent('dark mode');
  });
});
