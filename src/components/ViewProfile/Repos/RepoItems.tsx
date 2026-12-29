import React, { FC } from 'react';
import Octicon, { Repo, RepoForked } from '@primer/octicons-react';
import langColors from '../../../helpers/langColors';
import { RepoData } from '../../../helpers/globalInterfaces';
import './repoItems.css';

interface RepoItemsProps {
    repositories: RepoData[] | null;
}

const RepoItems: FC<RepoItemsProps> = ({ repositories }) => (
    <>
        <h2 className="section-title">Repositories</h2>
        <div className="repo-cards">
            {repositories?.map(repo => (
                <a key={repo.id} href={repo.html_url} className="repo-card surface-card">
                    <h3 className="repo-card__name">
                        <span className="repo-card__icon">
                            <Octicon icon={Repo} />
                        </span>
                        <span>{repo.name}</span>
                    </h3>
                    <p className="repo-card__description">{repo.description}</p>
                    <div className="repo-card__meta">
                        {repo.language && (
                            <span>
                                <span className="dot" style={{ backgroundColor: langColors[repo.language] }} />
                                {repo.language}
                            </span>
                        )}
                        <span title="Stars">
                            <i className="fas fa-star" />
                            <span>{repo.stargazers_count}</span>
                        </span>
                        <span title="Forks">
                            <Octicon icon={RepoForked} />
                            <span>{repo.forks}</span>
                        </span>
                        <span className="repo-card__size">{repo.size} KB</span>
                    </div>
                </a>
            ))}
        </div>
    </>
);

export default RepoItems;
