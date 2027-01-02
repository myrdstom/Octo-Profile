import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import RepoItems from './RepoItems';
import Pagination from './Pagination';
import { stateProps } from '../../../helpers/globalInterfaces';
import INITIAL_PAGE from '../../../constants/ViewProfile/repos';

const REPOS_PER_PAGE = 6;

const ReposView = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(INITIAL_PAGE);
    const { repos, loading } = useSelector((state: stateProps) => state.repos);

    useEffect(() => {
        if (repos === null && !loading) {
            navigate('/');
        }
    }, [navigate, repos, loading]);

    const firstRepo = (currentPage - INITIAL_PAGE) * REPOS_PER_PAGE;
    const currentRepos = repos?.slice(firstRepo, firstRepo + REPOS_PER_PAGE) ?? [];
    const pageCount = Math.ceil((repos?.length ?? 0) / REPOS_PER_PAGE);

    return (
        <section className="repositories">
            <RepoItems repositories={currentRepos} />
            {pageCount > 1 && (
                <Pagination pageCount={pageCount} currentPage={currentPage} onPageChange={setCurrentPage} />
            )}
        </section>
    );
};

export default ReposView;
