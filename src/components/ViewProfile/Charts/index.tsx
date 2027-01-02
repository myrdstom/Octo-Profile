import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import pieChart from '../../../helpers/pieChart';
import barChart from '../../../helpers/barChart';
import getLanguageShares from '../../../helpers/languageShares';
import { stateProps } from '../../../helpers/globalInterfaces';
import { POPULAR_REPOS_COUNT } from '../../../constants/ViewProfile/charts';
import './charts.css';

const Charts = () => {
    const navigate = useNavigate();
    const { repos, loading } = useSelector((state: stateProps) => state.repos);

    useEffect(() => {
        if (repos === null && !loading) {
            navigate('/');
        }
    }, [navigate, repos, loading]);

    const popularRepos = [...(repos ?? [])]
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, POPULAR_REPOS_COUNT);
    const names = popularRepos.map(repo => repo.name);
    const stars = popularRepos.map(repo => repo.stargazers_count);

    return (
        <section className="charts">
            <div className="chart-card surface-card">
                <HighchartsReact highcharts={Highcharts} options={pieChart(getLanguageShares(repos))} />
            </div>
            <div className="chart-card surface-card">
                <HighchartsReact highcharts={Highcharts} options={barChart(names, stars)} />
            </div>
        </section>
    );
};

export default Charts;
