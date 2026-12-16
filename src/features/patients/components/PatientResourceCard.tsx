import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface PatientResourceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    onClick: () => void;
}

const PatientResourceCard = ({
    icon: Icon,
    title,
    description,
    onClick,
}: PatientResourceCardProps) => {
    return (
        <button
            type="button"
            className="patient-resource-card"
            onClick={onClick}
        >
            <span className="patient-resource-icon">
                <Icon size={25} strokeWidth={1.8} />
            </span>

            <span className="patient-resource-content">
                <strong>{title}</strong>
                <span>{description}</span>
            </span>

            <ArrowRight
                className="patient-resource-arrow"
                size={20}
            />
        </button>
    );
};

export default PatientResourceCard;