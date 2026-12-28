
import {
    MapPin,
    Phone,
    Mail,
    Clock,
} from 'lucide-react';

export const contactInfo = [
    {
        id: 'address',
        icon: MapPin,
        titleKey: 'contact.info.address.title',
        value: '',
        fallbackKey: 'contact.info.pending',
    },
    {
        id: 'phone',
        icon: Phone,
        titleKey: 'contact.info.phone.title',
        value: '',
        fallbackKey: 'contact.info.pending',
    },
    {
        id: 'email',
        icon: Mail,
        titleKey: 'contact.info.email.title',
        value: '',
        fallbackKey: 'contact.info.pending',
    },
    {
        id: 'hours',
        icon: Clock,
        titleKey: 'contact.info.hours.title',
        value: '',
        fallbackKey: 'contact.info.pending',
    },
];
