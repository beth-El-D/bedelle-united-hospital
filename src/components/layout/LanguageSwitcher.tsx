
import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'om', label: 'OM', name: 'Afaan Oromo' },
    { code: 'am', label: 'አማ', name: 'አማርኛ' },
    { code: 'so', label: 'SO', name: 'Soomaali' },
    { code: 'ti', label: 'ትግ', name: 'ትግርኛ' },
];

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (language: string) => {
        void i18n.changeLanguage(language);
    };

    return (
        <div className="language-switcher">
            {languages.map((language) => (
                <button
                    key={language.code}
                    type="button"
                    className={
                        i18n.resolvedLanguage === language.code
                            ? 'language-button active'
                            : 'language-button'
                    }
                    onClick={() => changeLanguage(language.code)}
                    aria-label={`Change language to ${language.name}`}
                    aria-pressed={i18n.resolvedLanguage === language.code}
                >
                    {language.label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
