
import {
    MapPin,
    Phone,
    Mail,
    UserRound,
} from 'lucide-react';

export const contactInfo = [
    {
        id: 'address',
        icon: MapPin,
        titleKey: 'contact.info.address.title',
        valueKey: 'contact.info.address.value',
    },
    {
        id: 'contact',
        icon: UserRound,
        titleKey: 'contact.info.contact.title',
        valueKey: 'contact.info.contact.value',
    },
    {
        id: 'phone',
        icon: Phone,
        titleKey: 'contact.info.phone.title',
        valueKey: 'contact.info.phone.value',
    },
    {
        id: 'email',
        icon: Mail,
        titleKey: 'contact.info.email.title',
        valueKey: 'contact.info.email.value',
    },
];
