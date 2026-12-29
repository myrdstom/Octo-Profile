import React, { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import pieChart from '../../../helpers/pieChart';
import barChart from '../../../helpers/barChart';
import getLanguageShares from '../../../helpers/languageShares';
import { stateProps, Props } from '../../../helpers/globalInterfaces';
import { SPLICE_REPOS_START_POSITION, SPLICE_REPOS_DELETE_COUNT } from '../../../constants/ViewProfile/charts';
import './charts.css';

interface popular {
    name: string;
    stars: number;
}

const Charts: FC<Props> = ({ history }) => {
    const [repositoryNames, setRepositoryNames] = useState([]);
    const [repositoryStars, setRepositoryStars] = useState([]);
    const { repos, loading } = useSelector((state: stateProps) => state.repos);

    const names = [] as any;
    const stars = [] as any;

    useEffect(() => {
        if (repos === null && !loading) {
            history.push('/');
        }
        getPopularRepos();
    }, [history, repos]);

    const getPopularRepos = () => {
        const popularRepos: popular[] = [];
        if (repos) {
            repos.forEach(repo => {
                popularRepos.push({
                    name: repo.name,
                    stars: repo.stargazers_count
                });
            });
        }
        const sortPopularRepos: popular[] = popularRepos
            .sort((a, b) => b.stars - a.stars)
            .splice(SPLICE_REPOS_START_POSITION, SPLICE_REPOS_DELETE_COUNT);

        sortPopularRepos.forEach(popularRepo => {
            names.push(popularRepo.name);
            stars.push(popularRepo.stars);
        });

        setRepositoryNames(names);
        setRepositoryStars(stars);
    };

    return (
        <section className="charts">
            <div className="chart-card surface-card">
                <HighchartsReact highcharts={Highcharts} options={pieChart(getLanguageShares(repos))} />
            </div>
            <div className="chart-card surface-card">
                <HighchartsReact highcharts={Highcharts} options={barChart(repositoryNames, repositoryStars)} />
            </div>
        </section>
    );
};

export default Charts;
