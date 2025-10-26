# Contributing to TechBlog

Thank you for your interest in contributing to TechBlog! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, Node version, etc.)

### Suggesting Features

1. Check if the feature has been suggested
2. Create a new issue with:
   - Clear use case
   - Expected behavior
   - Possible implementation approach
   - Examples from other applications

### Pull Requests

1. Fork the repository
2. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes:
   - Follow the existing code style
   - Write clear commit messages
   - Add tests if applicable
   - Update documentation

4. Test your changes:
   ```bash
   pnpm install
   pnpm run dev
   # Test the functionality
   ```

5. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

6. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

7. Create a Pull Request:
   - Use a clear title
   - Describe your changes
   - Reference related issues
   - Add screenshots for UI changes

## Development Setup

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Code Style

### TypeScript
- Use TypeScript for all new code
- Properly type all variables and functions
- Avoid `any` type when possible

### React/Next.js
- Use functional components
- Use hooks appropriately
- Keep components small and focused
- Use proper prop typing

### NestJS
- Follow NestJS best practices
- Use dependency injection
- Keep controllers thin
- Use DTOs for validation

### Naming Conventions
- **Components:** PascalCase (`BlogCard.tsx`)
- **Files:** camelCase (`authStore.ts`)
- **Functions:** camelCase (`getUserBlogs()`)
- **Constants:** UPPER_SNAKE_CASE (`API_URL`)
- **Interfaces:** PascalCase with 'I' prefix or just PascalCase

### Formatting
- Use 2 spaces for indentation
- Use single quotes for strings
- Add trailing commas
- Use semicolons
- Run prettier before committing

## Project Structure

```
tech-blog/
├── apps/
│   ├── backend/      # NestJS API
│   └── frontend/     # Next.js App
├── packages/         # Shared packages (if any)
├── README.md
├── SETUP.md
└── CONTRIBUTING.md
```

## Testing

```bash
# Run frontend tests
cd apps/frontend
pnpm test

# Run backend tests
cd apps/backend
pnpm test
```

## Commit Message Format

Use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
```
feat: add blog search functionality
fix: resolve authentication token expiry issue
docs: update API documentation
style: format code with prettier
refactor: simplify blog card component
test: add unit tests for auth service
chore: update dependencies
```

## Areas for Contribution

### High Priority
- [ ] Unit and integration tests
- [ ] E2E tests with Playwright
- [ ] Search functionality
- [ ] Comments system
- [ ] Blog series/collections
- [ ] Author profiles

### Medium Priority
- [ ] Dark mode support
- [ ] RSS feed
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Image upload service
- [ ] Draft autosave

### Nice to Have
- [ ] Multi-language support
- [ ] Blog analytics dashboard
- [ ] Export blogs to PDF
- [ ] Code syntax highlighting themes
- [ ] Reading time estimate
- [ ] Blog bookmarking

## Questions?

Feel free to:
- Open an issue for questions
- Start a discussion
- Reach out to maintainers

Thank you for contributing! 🎉

