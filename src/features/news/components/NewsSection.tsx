
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    CalendarDays,
    Newspaper,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { newsArticles } from '../data/newsData';
import '../../home/styles/home.css';

const NewsSection = () => {
    const { t } = useTranslation();

    return (
        <section className="news-section">
            <div className="news-container">
                <div className="news-heading">
                    <div>
                        <span className="news-eyebrow">
                            {t('home.news.eyebrow')}
                        </span>

                        <h2>{t('home.news.title')}</h2>

                        <p>{t('home.news.description')}</p>
                    </div>

                    <Link to="/news" className="news-view-all">
                        {t('home.news.viewAll')}
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="news-grid">
                    {newsArticles.map((article, index) => (
                        <article
                            className="news-card"
                            key={article.id}
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            <Link
                                to={`/news/${article.id}`}
                                className="news-image-link"
                                aria-label={t(`home.news.articles.${article.id}.title`)}
                            >
                                <img
                                    src={article.image}
                                    alt={t(`home.news.articles.${article.id}.imageAlt`)}
                                    className="news-image"
                                    loading="lazy"
                                />

                                <span className="news-image-overlay" />
                            </Link>

                            <div className="news-card-content">
                                <div className="news-meta">
                                    <span className="news-category">
                                        {t(`home.news.categories.${article.category}`)}
                                    </span>

                                    <span className="news-date">
                                        <CalendarDays size={14} />
                                        {article.publishedAt
                                            ? article.publishedAt
                                            : t('home.news.draftLabel')}
                                    </span>
                                </div>

                                <h3>
                                    {t(`home.news.articles.${article.id}.title`)}
                                </h3>

                                <p>
                                    {t(`home.news.articles.${article.id}.excerpt`)}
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

                <div className="news-mobile-link">
                    <Link to="/news">
                        <Newspaper size={18} />
                        {t('home.news.viewAll')}
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
