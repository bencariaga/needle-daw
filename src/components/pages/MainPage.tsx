import { DawFooter, DawHeader, DawMain } from '@/components/organisms';

export default function MainPage() {
    return (
        <div className="main-page-container">
            <DawHeader />
            <DawMain />
            <DawFooter />
        </div>
    );
}
