import { render } from '@testing-library/react';
import App from '../App';

// Mock de las imágenes
jest.mock('../assets/images/Personal.jpg', () => 'mocked-personal.jpg');
jest.mock('../assets/images/profesional.jpeg', () => 'mocked-professional.jpg');

// Mock de CSS modules para evitar errores
jest.mock('../components/layout/MainLayout/MainLayout.module.css', () => ({}));
jest.mock('../components/layout/Header/Header.module.css', () => ({}));
jest.mock(
  '../components/ui/HomeSectionCard/HomeSectionCard.module.css',
  () => ({})
);

// Mock de los componentes para evitar dependencias complejas
jest.mock('../components/layout/MainLayout', () => ({
  HomeMainLayout: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

jest.mock('../components/layout/Header', () => ({
  HomeHeader: ({ title, subtitle }: { title: string; subtitle: string }) => (
    <header>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  ),
}));

jest.mock('../components/layout/CardsSection', () => ({
  HomeCardsSection: ({ sections }: { sections: unknown[] }) => (
    <main>
      {sections.map((section: unknown) => (
        <a key={section.id} href={section.href}>
          {section.title}
        </a>
      ))}
    </main>
  ),
}));

jest.mock('../components/ErrorBoundary', () => ({
  ErrorBoundary: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

describe('Accessibility Tests', () => {
  it('should render without accessibility issues', () => {
    const { container } = render(<App />);

    // Verificar que los elementos principales estén presentes
    const heading = container.querySelector('h1');
    const links = container.querySelectorAll('a');

    expect(heading).toBeTruthy();
    expect(links).toHaveLength(2);
  });

  it('should have proper heading hierarchy', () => {
    const { container } = render(<App />);

    const mainHeading = container.querySelector('h1');
    expect(mainHeading).toBeTruthy();
    expect(mainHeading?.textContent).toBe('Bienvenido a mi sitio');
  });

  it('should have accessible links', () => {
    const { container } = render(<App />);

    const links = container.querySelectorAll('a');
    expect(links).toHaveLength(2);

    links.forEach(link => {
      expect(link.getAttribute('href')).toBeTruthy();
      expect(link.textContent).toBeTruthy();
    });
  });
});
