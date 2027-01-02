import { PropsWithChildren } from 'react';
import { MarkGithubIcon } from '@primer/octicons-react';
import ThemeToggle from './ThemeToggle';
import './siteHeader.css';

const SiteHeader = ({ children }: PropsWithChildren) => (
    <header className="site-header shell">
        <div className="brand">
            <span className="brand__mark">
                <MarkGithubIcon size={22} />
            </span>
            OctoProfile
        </div>
        <div className="site-header__actions">
            <ThemeToggle />
            {children}
        </div>
    </header>
);

export default SiteHeader;
