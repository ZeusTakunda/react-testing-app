import { render, screen } from '@testing-library/react';
import App from './App';

test('renders count', () => {
  render(<App />);
  const heading = screen.getByText("My App");
  expect(heading).toBeInTheDocument();
});
