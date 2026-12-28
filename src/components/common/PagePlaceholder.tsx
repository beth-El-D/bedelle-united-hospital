
interface PagePlaceholderProps {
    title: string;
    description: string;
}

const PagePlaceholder = ({
    title,
    description,
}: PagePlaceholderProps) => {
    return (
        <section className="page-placeholder container">
            <span className="section-eyebrow">
                BEDELLE UNITED HOSPITAL
            </span>

            <h1>{title}</h1>

            <p>{description}</p>
        </section>
    );
};

export default PagePlaceholder;
