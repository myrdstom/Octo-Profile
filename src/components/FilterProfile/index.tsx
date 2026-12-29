import React, { FunctionComponent, useEffect, useRef, useState, ChangeEvent, FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'react-simple-snackbar';
import { closeOptions } from '../../helpers/snackbar.styles';
import { setRepos, setProfile } from '../../redux/actions/types';
import { stateProps, Props, Profile } from '../../helpers/globalInterfaces';
import { DEFAULT_USERNAME } from '../../constants/FilterProfile';
import SiteHeader from '../SiteHeader';
import './filter.css';

const FilterProfile: FunctionComponent<Props> = ({ history }) => {
    const [username, setUsername] = useState('');
    const [notify] = useSnackbar(closeOptions);

    const dispatch = useDispatch();
    const didMountRef = useRef(false);
    const profile = useSelector((state: Profile) => state.profile);
    const repos = useSelector((state: stateProps) => state.repos);

    useEffect(() => {
        if (didMountRef.current) {
            if (
                profile &&
                !profile.loading &&
                !repos.loading &&
                profile?.profile?.login.toLowerCase() === username.toLowerCase()
            ) {
                history.push('/profile');
            }
        } else didMountRef.current = true;
    }, [history, repos.loading, profile, username]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value.trim());

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (username === DEFAULT_USERNAME) {
            notify('Please enter a GitHub username');
            return;
        }
        dispatch(setProfile(username));
        dispatch(setRepos(username));
    };

    return (
        <div className="page">
            <SiteHeader />
            <main className="hero shell">
                <h1 className="hero__title">
                    View your <span className="hero__accent">Octo-Profile</span>
                </h1>
                <p className="hero__subtitle">See the languages, stars and repositories behind any GitHub account.</p>
                <form className="search" onSubmit={handleSubmit} noValidate>
                    <input
                        type="text"
                        className="search__input"
                        name="username"
                        aria-label="GitHub username"
                        placeholder="GitHub username"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={username}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" className="pill-button">
                        View profile
                    </button>
                </form>
            </main>
        </div>
    );
};

export default FilterProfile;
