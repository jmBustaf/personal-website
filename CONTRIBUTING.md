# Contributing to Personal Website

Thank you for your interest in contributing to this project! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 22.x or higher
- npm 10.x or higher
- Git

### Development Setup

1. Fork the repository
2. Clone your fork:

   ```bash
   git clone https://github.com/your-username/personal-website.git
   cd personal-website
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 Development Guidelines

### Code Style

- Follow the existing code style and conventions
- Use TypeScript for all new code
- Follow the ESLint configuration
- Use Prettier for code formatting
- Write meaningful commit messages

### Commit Convention

We use conventional commits. Please follow this format:

```
type(scope): description

[optional body]

[optional footer(s)]
```

Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Pull Request Process

1. Create a feature branch from `develop`
2. Make your changes
3. Run the following commands:
   ```bash
   npm run lint
   npm run type-check
   npm run format
   npm run build
   ```
4. Commit your changes with a descriptive message
5. Push to your fork
6. Create a Pull Request to the `develop` branch

### Testing

- Write tests for new features
- Ensure all tests pass
- Maintain or improve test coverage

## 🐛 Reporting Issues

When reporting issues, please include:

- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Browser and OS information

## 💡 Suggesting Features

When suggesting features, please include:

- Clear description of the feature
- Use case and motivation
- Potential implementation approach
- Any additional context

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)

## 📞 Contact

If you have any questions, feel free to reach out:

- GitHub: [@jmBustaf](https://github.com/jmBustaf)
- Email: jmbustaf@example.com

Thank you for contributing! 🎉
