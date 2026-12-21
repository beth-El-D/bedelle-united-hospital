
import type { LucideIcon } from 'lucide-react';

interface ContactInfoCardProps {
    icon: LucideIcon;
    title: string;
    value: string;
}

const ContactInfoCard = ({
    icon: Icon,
    title,
    value,
}: ContactInfoCardProps) => {
    return (
        <article className="contact-info-card">
            <div className="contact-info-icon">
                <Icon size={25} strokeWidth={1.8} />
            </div>

            <div className="contact-info-content">
                <h3>{title}</h3>
                <p>{value}</p>
            </div>
        </article>
    );
};

export default ContactInfoCard;
