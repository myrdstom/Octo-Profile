import React, { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Props } from '../../../helpers/globalInterfaces';
import './profileSummary.css';

interface stateProps {
    profile: {
        profile: {
            avatar_url: string;
            name: string;
            email: string;
            location: string;
            public_repos: number;
            followers: number;
            following: number;
            login: string;
        };
        loading: boolean;
    };
    repos: {
        repos: [
            {
                language: string;
                name: string;
                stargazers_count: number;
            }
        ];
        loading: boolean;
    };
}
const ProfileSummary: FC<Props> = ({ history }) => {
    const [user, setUser] = useState({
        avatar: '',
        name: '',
        username: '',
        location: '',
        repositories: 0,
        followers: 0,
        following: 0
    });

    const { profile, repos } = useSelector((state: stateProps) => state);

    useEffect(() => {
        if (repos.repos === null && !repos.loading) {
            history.push('/');
        } else {
            const { avatar_url, name, login, location, public_repos, followers, following } = profile.profile;

            setUser({
                avatar: avatar_url,
                name,
                username: login,
                location,
                repositories: public_repos,
                followers,
                following
            });
        }
    }, [history, repos.repos, repos.loading, profile.profile]);

    const { avatar, name, username, location, repositories, followers, following } = user;

    const stats = [
        { label: 'Repositories', value: repositories },
        { label: 'Followers', value: followers },
        { label: 'Following', value: following }
    ];

    return (
        <section className="profile-summary">
            <img className="profile-summary__avatar" src={avatar} alt="" />
            <div className="profile-summary__identity">
                <h1 className="profile-summary__name">{name || username}</h1>
                <div className="profile-summary__username">@{username}</div>
                {location && (
                    <div className="profile-summary__location">
                        <i className="fas fa-map-marker" /> {location}
                    </div>
                )}
            </div>
            <dl className="profile-summary__stats">
                {stats.map(({ label, value }) => (
                    <div key={label} className="stat">
                        <dt className="stat__label">{label}</dt>
                        <dd className="stat__value">{value.toLocaleString()}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
};

export default ProfileSummary;
