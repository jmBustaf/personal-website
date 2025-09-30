import { render, screen } from '@testing-library/react';
import App from '../App';

// Mock de las imágenes para evitar errores en tests
jest.mock('../assets/images/Personal.jpg', () => 'mocked-personal.jpg');
jest.mock('../assets/images/profesional.jpeg', () => 'mocked-professional.jpg');

// Mock de los componentes para aislar el test de App
jest.mock('../components/layout/MainLayout', () => ({
  HomeMainLayout: ({ children }: { children: React.ReactNode }) => (
    <div data-testid='main-layout'>{children}</div>
  ),
}));

jest.mock('../components/layout/Header', () => ({
  HomeHeader: ({ title, subtitle }: { title: string; subtitle: string }) => (
    <header data-testid='header'>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  ),
}));

jest.mock('../components/layout/CardsSection', () => ({
  HomeCardsSection: ({ sections }: { sections: unknown[] }) => (
    <main data-testid='cards-section'>
      {sections.map((section: unknown) => (
        <div key={section.id} data-testid={`card-${section.id}`}>
          {section.title}
        </div>
      ))}
    </main>
  ),
}));

jest.mock('../components/ErrorBoundary', () => ({
  ErrorBoundary: ({ children }: { children: React.ReactNode }) => (
    <div data-testid='error-boundary'>{children}</div>
  ),
}));

describe('App', () => {
  it('should render without crashing', () => {
    render(<App />);

    expect(screen.getByTestId('error-boundary')).toBeTruthy();
    expect(screen.getByTestId('main-layout')).toBeTruthy();
  });

  it('should render header with correct props', () => {
    render(<App />);

    const header = screen.getByTestId('header');
    expect(header).toBeTruthy();
    expect(screen.getByText('Bienvenido a mi sitio')).toBeTruthy();
    expect(
      screen.getByText(
        'Descubre mi perfil profesional y mi lado personal en un mismo lugar.'
      )
    ).toBeTruthy();
  });

  it('should render cards section with sections data', () => {
    render(<App />);

    const cardsSection = screen.getByTestId('cards-section');
    expect(cardsSection).toBeTruthy();

    // Verificar que se rendericen las dos secciones
    expect(screen.getByTestId('card-professional')).toBeTruthy();
    expect(screen.getByTestId('card-personal')).toBeTruthy();
  });

  it('should have proper error boundary integration', () => {
    render(<App />);

    const errorBoundary = screen.getByTestId('error-boundary');
    expect(errorBoundary).toBeTruthy();

    // Verificar que el contenido esté dentro del ErrorBoundary
    const mainLayout = screen.getByTestId('main-layout');
    expect(errorBoundary.contains(mainLayout)).toBe(true);
  });

  it('should pass correct sections to CardsSection component', () => {
    render(<App />);

    // Verificar que las secciones se rendericen correctamente
    expect(screen.getByText('Profesional')).toBeTruthy();
    expect(screen.getByText('Personal')).toBeTruthy();
  });

  it('should have proper heading hierarchy', () => {
    render(<App />);

    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toBeTruthy();
    expect(mainHeading.textContent).toBe('Bienvenido a mi sitio');
  });
});
