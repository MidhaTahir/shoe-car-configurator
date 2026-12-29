import { act, fireEvent, render, screen } from '@testing-library/react';
import { ColorPicker, state } from './ShoeConfig';

// The real picker is a drag surface; a button that reports one colour is enough to test the wiring.
jest.mock('react-colorful', () => ({
  HexColorPicker: ({ color, onChange }) => (
    <button data-color={color || ''} onClick={() => onChange('#123456')}>
      pick
    </button>
  ),
}));

const initial = JSON.parse(JSON.stringify(state.items));

beforeEach(() => {
  state.current = null;
  Object.assign(state.items, initial);
});

test('shows the selected part and its current colour', async () => {
  render(<ColorPicker />);
  await act(async () => {
    state.current = 'laces';
  });
  expect(screen.getByRole('heading')).toHaveTextContent('laces');
  expect(screen.getByText('pick')).toHaveAttribute('data-color', '#ff3');
});

test('picking a colour changes only the selected part', async () => {
  state.current = 'sole';
  render(<ColorPicker />);
  await act(async () => fireEvent.click(screen.getByText('pick')));
  expect(state.items.sole).toBe('#123456');
  expect(state.items.laces).toBe('#ff3');
});

test('picking a colour with nothing selected changes nothing', async () => {
  render(<ColorPicker />);
  await act(async () => fireEvent.click(screen.getByText('pick')));
  expect(state.items).toEqual(initial);
  expect('null' in state.items).toBe(false);
});
