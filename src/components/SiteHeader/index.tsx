import React, { FC } from 'react';
import Octicon, { MarkGithub } from '@primer/octicons-react';
import ThemeToggle from './ThemeToggle';
import './siteHeader.css';

const SiteHeader: FC = ({ children }) => (
    <header className="site-header shell">
        <div className="brand">
            <span className="brand__mark">
                <Octicon icon={MarkGithub} size={22} />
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
