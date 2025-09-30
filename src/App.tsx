import { HomeMainLayout } from './components/layout/MainLayout';
import { HomeHeader } from './components/layout/Header';
import { HomeCardsSection } from './components/layout/CardsSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HOME_SECTIONS } from './constants/sections';

function App() {
  return (
    <ErrorBoundary>
      <HomeMainLayout>
        <HomeHeader
          title='Bienvenido a mi sitio'
          subtitle='Descubre mi perfil profesional y mi lado personal en un mismo lugar.'
        />
        <HomeCardsSection sections={HOME_SECTIONS} />
      </HomeMainLayout>
    </ErrorBoundary>
  );
}

export default App;
