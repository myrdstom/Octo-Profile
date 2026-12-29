import React, { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { History } from 'history';
import RepoItems from './RepoItems';
import Pagination from './Pagination';
import { stateProps } from '../../../helpers/globalInterfaces';
import INITIAL_PAGE from '../../../constants/ViewProfile/repos';

interface Props {
    history: History;
}

const ReposView: FC<Props> = ({ history }) => {
    const [currentPage, setCurrentPage] = useState(INITIAL_PAGE);
    const [reposPerPage] = useState(6);
    const [currentRepos, setCurrentRepos] = useState([]);

    const { repos, loading } = useSelector((state: stateProps) => state.repos);

    useEffect(() => {
        if (repos === null && !loading) {
            history.push('/');
        }
    }, [history, repos, loading]);

    useEffect(() => {
        const indexOfLastRepo = currentPage * reposPerPage;
        const indexOfFirstRepo = indexOfLastRepo - reposPerPage;
        setCurrentRepos(repos?.slice(indexOfFirstRepo, indexOfLastRepo) as any);
    }, [repos, currentPage]);

    const pageCount = Math.ceil((repos?.length ?? 0) / reposPerPage);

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
