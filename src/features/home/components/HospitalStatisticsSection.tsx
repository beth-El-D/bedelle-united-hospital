import { useEffect, useRef, useState } from 'react';
import {
    Activity,
    Building2,
    HeartPulse,
    Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

type Statistic = {
    key: string;
    icon: ReactNode;
    value: number | null;
    suffix?: string;
};

const AnimatedCounter = ({
    value,
    suffix = '',
}: {
    value: number | null;
    suffix?: string;
}) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const element = counterRef.current;

        if (!element || value === null) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [value]);

    useEffect(() => {
        if (!isVisible || value === null) return;

        const duration = 1800;
        const startTime = performance.now();

        let animationFrame = 0;

        const animate = (currentTime: number) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1,
            );

            const easedProgress = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(easedProgress * value));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isVisible, value]);

    return (
        <span ref={counterRef} className="statistic-number">
            {value === null ? '—' : `${count.toLocaleString()}${suffix}`}
        </span>
    );
};

const HospitalStatisticsSection = () => {
    const { t } = useTranslation();

    const statistics: Statistic[] = [
        {
            key: 'patients',
            icon: <Users size={29} />,
            value: null,
            suffix: '+',
        },
        {
            key: 'professionals',
            icon: <HeartPulse size={29} />,
            value: null,
            suffix: '+',
        },
        {
            key: 'departments',
            icon: <Building2 size={29} />,
            value: null,
        },
        {
            key: 'experience',
            icon: <Activity size={29} />,
            value: null,
            suffix: '+',
        },
    ];

    return (
        <section className="hospital-statistics-section">
            <div className="statistics-container">
                <div className="statistics-heading">
                    <span className="statistics-eyebrow">
                        {t('home.statistics.eyebrow')}
                    </span>

                    <h2>{t('home.statistics.title')}</h2>

                    <p>{t('home.statistics.description')}</p>
                </div>

                <div className="statistics-grid">
                    {statistics.map((statistic, index) => (
                        <article
                            className="statistics-card"
                            key={statistic.key}
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            <div className="statistics-icon">
                                {statistic.icon}
                            </div>

                            <AnimatedCounter
                                value={statistic.value}
                                suffix={statistic.suffix}
                            />

                            <h3>
                                {t(`home.statistics.items.${statistic.key}.title`)}
                            </h3>

                            <span className="statistics-status">
                                {t('home.statistics.pending')}
                            </span>
                        </article>
                    ))}
                </div>

                <p className="statistics-note">
                    {t('home.statistics.note')}
                </p>
            </div>
        </section>
    );
};

export default HospitalStatisticsSection;
