import { fireEvent, render, screen, within } from '@testing-library/react';
import Stocklist from './componets/stockList';

// Bootstrap registers the action bar animation in the browser.
jest.mock('bootstrap/js/src/collapse.js', () => ({}));

const saveKey = 'Stock_Market_Game_Calculator';

beforeEach(() => {
    window.localStorage.clear();
    jest.useFakeTimers();
});

afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
});

test('renders the player portfolio and separate buy calculator', () => {
    render(<Stocklist />);

    expect(screen.getByRole('heading', { name: 'Player Shares' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Stock Controls' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Buy Calculator' })).toBeInTheDocument();

    const portfolio = screen.getAllByRole('columnheader', { name: 'Stock Owned' })[0].closest('table');
    expect(within(portfolio).getByText('Alcoa')).toBeInTheDocument();
});

test('deducts the confirmed $100 fee and restores the wallet on remount', () => {
    const confirm = jest.spyOn(window, 'confirm').mockReturnValue(true);
    const { unmount } = render(<Stocklist />);

    fireEvent.click(screen.getByRole('button', { name: '$100 Fee' }));

    expect(confirm).toHaveBeenCalledWith('Did you land on $100 fine?');
    expect(JSON.parse(window.localStorage.getItem(saveKey)).dicwalletTotal).toBe(-100);

    unmount();
    render(<Stocklist />);
    fireEvent.click(screen.getByRole('button', { name: '$100 Fee' }));

    expect(JSON.parse(window.localStorage.getItem(saveKey)).dicwalletTotal).toBe(-200);
});

test('leaves the game unchanged when the $100 fee is canceled', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(false);
    render(<Stocklist />);
    const savedGame = window.localStorage.getItem(saveKey);

    fireEvent.click(screen.getByRole('button', { name: '$100 Fee' }));

    expect(window.localStorage.getItem(saveKey)).toBe(savedGame);
});