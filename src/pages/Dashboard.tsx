import { useTranslation } from 'react-i18next'
import MainLayout from '../components/MainLayout'
import '../App.css'

function Dashboard() {
    const { t } = useTranslation()

    return (
        <MainLayout>
            <h2>{t('common.welcome')}</h2>
            <p>{t('common.selectMenu')}</p>
        </MainLayout>
    )
}

export default Dashboard
