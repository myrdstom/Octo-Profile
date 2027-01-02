import { type Mock, beforeEach, expect, test, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import FilterProfile from '../components/FilterProfile';
import { setProfile, setRepos } from '../redux/actions/types';

const { navigate, notify } = vi.hoisted(() => ({ navigate: vi.fn(), notify: vi.fn() }));

vi.mock('react-redux', () => ({ useDispatch: vi.fn(), useSelector: vi.fn() }));
vi.mock('react-router', () => ({ useNavigate: () => navigate }));
vi.mock('notistack', () => ({ useSnackbar: () => ({ enqueueSnackbar: notify }) }));

const dispatch = vi.fn();

const renderSearch = () => {
    const view = render(<FilterProfile />);
    return {
        input: view.getByLabelText('GitHub username') as HTMLInputElement,
        button: view.getByText('View profile')
    };
};

beforeEach(() => {
    vi.clearAllMocks();
    (useDispatch as unknown as Mock).mockReturnValue(dispatch);
    (useSelector as unknown as Mock).mockImplementation(selector =>
        selector({ profile: { profile: null, loading: false }, repos: { repos: null, loading: false } })
    );
});

test('searches for the typed username when the button is clicked', () => {
    const { input, button } = renderSearch();
    fireEvent.change(input, { target: { value: 'octocat' } });
    fireEvent.click(button);

    expect(dispatch).toHaveBeenCalledWith(setProfile('octocat'));
    expect(dispatch).toHaveBeenCalledWith(setRepos('octocat'));
});

test('asks for a username instead of searching when the field is empty', () => {
    const { button } = renderSearch();
    fireEvent.click(button);

    expect(dispatch).not.toHaveBeenCalled();
    expect(notify).toHaveBeenCalledWith('Please enter a GitHub username', expect.anything());
});
