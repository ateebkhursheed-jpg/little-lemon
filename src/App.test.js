import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';

test('Renders the booking form heading', () => {
  render(<BookingForm />);
  const headingElement = screen.getByText("Choose date");
  expect(headingElement).toBeInTheDocument();
});