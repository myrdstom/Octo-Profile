import { useEffect, useRef, useState, ChangeEvent, SubmitEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { useSnackbar } from 'notistack';
import { closeOptions } from '../../helpers/snackbar.styles';
import { setRepos, setProfile } from '../../redux/actions/types';
import { stateProps, Profile } from '../../helpers/globalInterfaces';
import { DEFAULT_USERNAME } from '../../constants/FilterProfile';
import SiteHeader from '../SiteHeader';
import './filter.css';

const FilterProfile = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const { enqueueSnackbar } = useSnackbar();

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
                navigate('/profile');
            }
        } else didMountRef.current = true;
    }, [navigate, repos.loading, profile, username]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value.trim());

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        if (username === DEFAULT_USERNAME) {
            enqueueSnackbar('Please enter a GitHub username', closeOptions);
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
