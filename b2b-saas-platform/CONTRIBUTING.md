# Contributing to B2B SaaS Platform

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Respect differing viewpoints

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. Use the bug report template
3. Include:
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details
   - Screenshots if applicable

### Suggesting Enhancements

1. Check existing feature requests
2. Clearly describe the feature
3. Explain the use case
4. Provide examples if possible

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Write/update tests
5. Update documentation
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/b2b-saas-platform.git
cd b2b-saas-platform

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Set up environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start development
docker-compose up
```

## Coding Standards

### JavaScript/React

- Use ES6+ features
- Follow Airbnb style guide
- Use meaningful variable names
- Write self-documenting code
- Add comments for complex logic

### Backend

- Use async/await over callbacks
- Implement proper error handling
- Validate all inputs
- Use Prisma for database queries
- Follow RESTful conventions

### Frontend

- Use functional components with hooks
- Implement proper loading states
- Handle errors gracefully
- Use Tailwind CSS for styling
- Keep components focused and reusable

### Git Commit Messages

Format: `type(scope): message`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

Examples:
```
feat(auth): add password reset functionality
fix(api): resolve organization creation bug
docs(readme): update installation instructions
```

## Testing

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Writing Tests

- Write tests for new features
- Update tests for bug fixes
- Aim for good coverage
- Test edge cases

## Documentation

- Update README for new features
- Document API changes in docs/API.md
- Add JSDoc comments for complex functions
- Include examples where helpful

## Review Process

1. Code review by maintainers
2. All tests must pass
3. Documentation must be updated
4. Changes must align with project goals

## Questions?

- Open a discussion
- Join our community chat
- Email: dev@yoursaas.com

Thank you for contributing!
