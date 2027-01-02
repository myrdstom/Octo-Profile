import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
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
        } | null;
        loading: boolean;
    };
    repos: {
        repos:
            | [
                  {
                      language: string;
                      name: string;
                      stargazers_count: number;
                  }
              ]
            | null;
        loading: boolean;
    };
}

const ProfileSummary = () => {
    const navigate = useNavigate();
    const { profile } = useSelector((state: stateProps) => state.profile);
    const { repos, loading } = useSelector((state: stateProps) => state.repos);

    useEffect(() => {
        if (repos === null && !loading) {
            navigate('/');
        }
    }, [navigate, repos, loading]);

    if (!profile) {
        return null;
    }

    const { avatar_url: avatar, name, login: username, location } = profile;

    const stats = [
        { label: 'Repositories', value: profile.public_repos },
        { label: 'Followers', value: profile.followers },
        { label: 'Following', value: profile.following }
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
