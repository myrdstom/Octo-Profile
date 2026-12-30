/* eslint-env jest */
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from '../App';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn() } }));
jest.mock('highcharts', () => ({}));
jest.mock('highcharts-react-official', () => ({
    __esModule: true,
    default: ({ options }: any) => <div data-testid="chart">{JSON.stringify(options.series[0].data)}</div>
}));

const get = axios.get as jest.Mock;

const profile = {
    login: 'octocat',
    name: 'The Octocat',
    avatar_url: 'https://example.com/octocat.png',
    location: 'San Francisco',
    public_repos: 1200,
    followers: 34,
    following: 5
};

const buildRepo = (id: number, language: string | null) => ({
    id,
    name: `repo-${id}`,
    description: 'A repo',
    language,
    size: 10,
    stargazers_count: id * 10,
    forks: 3,
    html_url: `https://github.com/octocat/repo-${id}`
});

const repos = [1, 2, 3, 4, 5, 6].map(id => buildRepo(id, id === 6 ? null : 'TypeScript'));

const search = (username: string) => {
    fireEvent.change(screen.getByLabelText('GitHub username'), { target: { value: username } });
    fireEvent.click(screen.getByText('View profile'));
};

// The app and its store live as long as this file, so the tests follow one visit.
beforeEach(() => jest.clearAllMocks());

test('a profile opened without a search goes back to the search page', () => {
    window.history.pushState({}, '', '/profile');
    // The summary has nothing to show yet, so the search page takes its place.
    render(<App />);

    expect(window.location.pathname).toBe('/');
    expect(screen.getByLabelText('GitHub username')).toBeInTheDocument();
});

test('a search loads the account from GitHub and shows its profile, charts and repositories', async () => {
    get.mockImplementation((url: string) => Promise.resolve({ data: url.includes('/repos') ? repos : profile }));
    render(<App />);
    search('Octocat');

    expect(await screen.findByRole('heading', { level: 1, name: 'The Octocat' })).toBeInTheDocument();
    expect(window.location.pathname).toBe('/profile');
    expect(get).toHaveBeenCalledWith(expect.stringContaining('/Octocat?client_id='));
    expect(get).toHaveBeenCalledWith(expect.stringContaining('/Octocat/repos?per_page=50'));

    expect(screen.getByText('@octocat')).toBeInTheDocument();
    expect(screen.getByText('San Francisco')).toBeInTheDocument();
    expect(screen.getByText((1200).toLocaleString())).toBeInTheDocument();
    expect(screen.getByText('repo-1')).toBeInTheDocument();

    const [languages, stars] = screen.getAllByTestId('chart').map(chart => JSON.parse(chart.textContent as string));
    expect(languages).toEqual([{ name: 'TypeScript', y: 5 }]);
    // The five most starred, highest first
    expect(stars).toEqual([60, 50, 40, 30, 20]);

    fireEvent.click(screen.getByText('New search'));
    expect(screen.getByLabelText('GitHub username')).toBeInTheDocument();
});

test('a search that fails stays on the search page', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    get.mockRejectedValue(new Error('Not Found'));
    render(<App />);
    search('nobody-here');

    await waitFor(() => expect(warn).toHaveBeenCalledTimes(2));
    expect(window.location.pathname).toBe('/');
    warn.mockRestore();
});
