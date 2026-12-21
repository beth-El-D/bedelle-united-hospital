import { Link, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    CalendarDays,
    ArrowRight,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { newsArticles } from '../data/newsData';
import '../styles/news.css';
import '../../home/styles/home.css';
import SEO from '../../../components/seo/SEO';

const NewsDetailPage = () => {
    const { articleId } = useParams<{ articleId: string }>();
    const { t } = useTranslation();

    const article = newsArticles.find(
        (item) => item.id === articleId,
    );

    if (!article) {
        return (
            <main className="news-detail-page">
                <div className="news-not-found">
                    <span className="news-eyebrow">
                        {t('home.news.eyebrow')}
                    </span>

                    <h1>{t('home.news.notFoundTitle')}</h1>

                    <p>{t('home.news.notFound')}</p>

                    <Link to="/news" className="news-detail-back">
                        <ArrowLeft size={17} />
                        {t('home.news.backToNews')}
                    </Link>
                </div>
            </main>
        );
    }

    const articleTranslationKey =
        `home.news.articles.${article.id}`;

    const articleTitle = t(`${articleTranslationKey}.title`);
    const articleDescription = t(`${articleTranslationKey}.excerpt`);

    return (
        <main className="news-detail-page">
            <SEO
                title={articleTitle}
                description={articleDescription}
                image={article.image}
                type="article"
            />
            <div className="news-detail-container">
                <Link to="/news" className="news-detail-back">
                    <ArrowLeft size={17} />
                    {t('home.news.backToNews')}
                </Link>

                <article className="news-detail-article">
                    <div className="news-detail-heading">
                        <span className="news-category">
                            {t(`home.news.categories.${article.category}`)}
                        </span>

                        <div className="news-detail-date">
                            <CalendarDays size={16} />
                            {article.publishedAt ??
                                t('home.news.draftLabel')}
                        </div>

                        <h1>
                            {t(`${articleTranslationKey}.title`)}
                        </h1>

                        <p className="news-detail-excerpt">
                            {t(`${articleTranslationKey}.excerpt`)}
                        </p>
                    </div>

                    <div className="news-detail-image-wrapper">
                        <img
                            src={article.image}
                            alt={t(`${articleTranslationKey}.imageAlt`)}
                            className="news-detail-image"
                        />
                    </div>

                    <div className="news-preview-notice">
                        <strong>{t('home.news.previewTitle')}</strong>
                        <p>{t('home.news.previewNote')}</p>
                    </div>

                    <div className="news-detail-body">
                        <h2>{t('home.news.articleContentHeading')}</h2>

                        <p>
                            {t(`${articleTranslationKey}.body`)}
                        </p>
                    </div>

                    <div className="news-detail-footer">
                        <Link to="/news" className="news-read-more">
                            <ArrowLeft size={17} />
                            {t('home.news.backToNews')}
                        </Link>

                        <Link to="/" className="news-home-link">
                            {t('home.news.backHome')}
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </article>
            </div>
        </main>
    );
};

export default NewsDetailPage;
