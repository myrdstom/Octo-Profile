/* eslint-env jest */
import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import FilterProfile from '../components/FilterProfile';
import { setProfile, setRepos } from '../redux/actions/types';

const mockNotify = jest.fn();

jest.mock('react-redux', () => ({ useDispatch: jest.fn(), useSelector: jest.fn() }));
jest.mock('react-simple-snackbar', () => ({ useSnackbar: () => [mockNotify] }));

const dispatch = jest.fn();
const history = { push: jest.fn() } as any;

const renderSearch = () => {
    const view = render(<FilterProfile history={history} />);
    return {
        input: view.getByLabelText('GitHub username') as HTMLInputElement,
        button: view.getByText('View profile')
    };
};

beforeEach(() => {
    jest.clearAllMocks();
    (useDispatch as jest.Mock).mockReturnValue(dispatch);
    (useSelector as jest.Mock).mockImplementation(selector =>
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
    expect(mockNotify).toHaveBeenCalledWith('Please enter a GitHub username');
});
