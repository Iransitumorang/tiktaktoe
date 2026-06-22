import { render, screen } from '@testing-library/react';
import App from './App';

test('renders player name form', () => {
  render(<App />);

  expect(screen.getByText(/Enter Player Names/i)).toBeInTheDocument();
  expect(screen.getByText(/Noughts and Crosses/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Player X/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Player O/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Start Game/i })).toBeInTheDocument();
});