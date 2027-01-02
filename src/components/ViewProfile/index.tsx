import { Link } from 'react-router';
import SiteHeader from '../SiteHeader';
import ProfileSummary from './profileSummary';
import Charts from './Charts';
import ReposView from './Repos';

const ProfileDetailsView = () => (
    <div className="page">
        <SiteHeader>
            <Link to="/" className="pill-button">
                New search
            </Link>
        </SiteHeader>
        <main className="shell">
            <ProfileSummary />
            <Charts />
            <ReposView />
        </main>
    </div>
);

export default ProfileDetailsView;
