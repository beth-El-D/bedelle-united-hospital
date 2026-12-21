
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    newsArticles,
    type NewsArticle,
} from '../data/newsData';
import '../styles/news.css';
import SEO from '../../../components/seo/SEO';

type NewsFilter =
    | 'all'
    | NewsArticle['category'];

const NewsPage = () => {
    const { t } = useTranslation();
    const [activeFilter, setActiveFilter] =
        useState<NewsFilter>('all');

    const filters: NewsFilter[] = [
        'all',
        'announcement',
        'healthInformation',
        'hospitalUpdate',
    ];

    const filteredArticles =
        activeFilter === 'all'
            ? newsArticles
            : newsArticles.filter(
                (article) => article.category === activeFilter,
            );

    return (
        <main className="news-page">
            <SEO
                title={t('home.news.title')}
                description={t('home.news.description')}
            />
            <section className="news-page-hero">
                <div className="news-page-hero-content">
                    <Link to="/" className="news-back-home">
                        <ArrowLeft size={17} />
                        {t('home.news.backHome')}
                    </Link>

                    <span className="news-eyebrow">
                        {t('home.news.eyebrow')}
                    </span>

                    <h1>{t('home.news.title')}</h1>

                    <p>{t('home.news.description')}</p>
                </div>
            </section>

            <section className="news-listing-section">
                <div className="news-container">
                    <div className="news-listing-heading">
                        <div>
                            <span className="news-eyebrow">
                                {t('home.news.browseLabel')}
                            </span>
                            <h2>{t('home.news.allArticles')}</h2>
                        </div>

                        <span className="news-result-count">
                            {filteredArticles.length}{' '}
                            {t('home.news.articlesCount')}
                        </span>
                    </div>

                    <div
                        className="news-filter-list"
                        role="group"
                        aria-label={t('home.news.filterLabel')}
                    >
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                className={`news-filter-button ${activeFilter === filter ? 'active' : ''
                                    }`}
                                onClick={() => setActiveFilter(filter)}
                                aria-pressed={activeFilter === filter}
                            >
                                {filter === 'all'
                                    ? t('home.news.allCategories')
                                    : t(`home.news.categories.${filter}`)}
                            </button>
                        ))}
                    </div>

                    <div className="news-grid">
                        {filteredArticles.map((article, index) => (
                            <article
                                className="news-card"
                                key={article.id}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <Link
                                    to={`/news/${article.id}`}
                                    className="news-image-link"
                                >
                                    <img
                                        src={article.image}
                                        alt={t(
                                            `home.news.articles.${article.id}.imageAlt`,
                                        )}
                                        className="news-image"
                                        loading="lazy"
                                    />
                                    <span className="news-image-overlay" />
                                </Link>

                                <div className="news-card-content">
                                    <div className="news-meta">
                                        <span className="news-category">
                                            {t(
                                                `home.news.categories.${article.category}`,
                                            )}
                                        </span>

                                        <span className="news-date">
                                            <CalendarDays size={14} />
                                            {article.publishedAt ??
                                                t('home.news.draftLabel')}
                                        </span>
                                    </div>

                                    <h3>
                                        {t(
                                            `home.news.articles.${article.id}.title`,
                                        )}
                                    </h3>

                                    <p>
                                        {t(
                                            `home.news.articles.${article.id}.excerpt`,
                                        )}
                                    </p>

                                    <Link
                                        to={`/news/${article.id}`}
                                        className="news-read-more"
                                    >
                                        {t('home.news.readMore')}
                                        <ArrowRight size={17} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filteredArticles.length === 0 && (
                        <div className="news-empty-state">
                            <p>{t('home.news.noArticles')}</p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default NewsPage;
