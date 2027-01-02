import { type Mock, beforeEach, expect, test, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { useSelector } from 'react-redux';
import ReposView from '../components/ViewProfile/Repos';

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock('react-router', () => ({ useNavigate: () => navigate }));
vi.mock('react-redux', () => ({ useSelector: vi.fn() }));

const buildRepo = (id: number) => ({
    id,
    name: `repo-${id}`,
    description: 'A repo',
    language: 'TypeScript',
    size: 10,
    stargazers_count: 100 + id,
    forks: 3,
    url: `https://api.github.com/repos/octocat/repo-${id}`,
    html_url: `https://github.com/octocat/repo-${id}`
});

const renderRepos = (repos: object[] | null) => {
    (useSelector as unknown as Mock).mockImplementation(selector => selector({ repos: { repos, loading: false } }));
    return render(<ReposView />);
};

const sevenRepos = [1, 2, 3, 4, 5, 6, 7].map(buildRepo);

beforeEach(() => vi.clearAllMocks());

test('shows the star count and links to the GitHub page', () => {
    const { getByText } = renderRepos([buildRepo(1)]);

    expect(getByText('101')).toBeInTheDocument();
    expect(getByText('repo-1').closest('a')).toHaveAttribute('href', 'https://github.com/octocat/repo-1');
});

test('pages through the repositories', () => {
    const { getByLabelText, getByText, queryByText } = renderRepos(sevenRepos);
    expect(queryByText('repo-7')).toBeNull();
    expect(getByLabelText('Previous page')).toBeDisabled();

    fireEvent.click(getByLabelText('Next page'));

    expect(getByText('repo-7')).toBeInTheDocument();
    expect(queryByText('repo-1')).toBeNull();
    expect(getByText('2')).toHaveAttribute('aria-current', 'page');
    expect(getByText('Page 2 of 2')).toBeInTheDocument();
    expect(getByLabelText('Next page')).toBeDisabled();

    fireEvent.click(getByText('1'));
    expect(getByText('repo-1')).toBeInTheDocument();
});

test('shows a gap when there are many pages', () => {
    const { getByText } = renderRepos(Array.from({ length: 50 }, (_, index) => buildRepo(index + 1)));
    expect(getByText('…')).toBeInTheDocument();
});

test('hides pagination when everything fits on one page', () => {
    const { queryByLabelText } = renderRepos([buildRepo(1)]);
    expect(queryByLabelText('Next page')).toBeNull();
});

test('returns to the search page when no repositories have been loaded', () => {
    renderRepos(null);
    expect(navigate).toHaveBeenCalledWith('/');
});
