import React, { FunctionComponent } from 'react';

import { History } from 'history';
import { Link } from 'react-router-dom';
import SiteHeader from '../SiteHeader';
import ProfileSummary from './profileSummary';
import Charts from './Charts';
import ReposView from './Repos';

interface Props {
    history: History;
    repos: {
        repos: {
            repos: RepoData[] | null;
            loading: boolean;
        };
    };
}

interface RepoData {
    id: string;
    description: string;
    language: string;
    name: string;
    size: string;
    stars: number;
    forks: number;
    stargazers_count: number;
    html_url: string;
    forks_count: number;
}

const ProfileDetailsView: FunctionComponent<Props> = props => (
    <div className="page">
        <SiteHeader>
            <Link to="/" className="pill-button">
                New search
            </Link>
        </SiteHeader>
        <main className="shell">
            <ProfileSummary {...props} />
            <Charts {...props} />
            <ReposView {...props} />
        </main>
    </div>
);

export default ProfileDetailsView;
