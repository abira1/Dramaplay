# Contributing to DramaPlay

Thank you for your interest in contributing to DramaPlay! We welcome contributions from everyone. This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions. We're building a community where everyone feels welcome.

## Before You Start

- Check [existing issues](https://github.com/abira1/dramaplay/issues) and [pull requests](https://github.com/abira1/dramaplay/pulls)
- Make sure your contribution aligns with the project's vision and goals
- Read this entire document

## Getting Started

### 1. Fork and Clone

```bash
git clone https://github.com/YOUR_USERNAME/dramaplay.git
cd dramaplay
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or for bug fixes:
git checkout -b fix/your-bug-fix
```

### 3. Set Up Development Environment

```bash
npm install
npm run dev
```

### 4. Make Your Changes

- Write clear, descriptive commit messages
- Follow the existing code style
- Add comments for complex logic
- Keep functions small and focused

### 5. Test Your Changes

```bash
npm run lint
npm run build
npm run preview
```

### 6. Commit and Push

```bash
git add .
git commit -m "feat: Add amazing new feature"
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

- Use a clear, descriptive title
- Reference related issues if applicable
- Describe what changes you made and why
- Include screenshots for UI changes

## Coding Standards

### TypeScript

- Use proper type annotations
- Avoid `any` types when possible
- Create interfaces for complex data structures

```typescript
// Good
interface ContentItem {
  id: string;
  title: string;
  poster: string;
}

// Avoid
const content: any = { /* ... */ };
```

### React Components

- Use functional components and hooks
- Use meaningful component names
- Keep components focused and reusable

```typescript
// Good
export function MovieCard({ movie }: { movie: ContentItem }) {
  return (
    <div className="...">
      {movie.title}
    </div>
  );
}

// File: components/ui/MovieCard.tsx
```

### Styling

- Use Tailwind CSS utility classes
- Avoid inline styles
- Use CSS variables for theme consistency

```typescript
// Good
<div className="bg-[#161820] border border-[#222] rounded-xl p-6">

// Avoid
<div style={{ backgroundColor: '#161820', border: '1px solid #222' }}>
```

### Comments

```typescript
// Use headers for sections
// --- Firebase Service ---

// Use single-line comments for brief explanations
const userId = getCurrentUserId(); // Get from session

// Use block comments for complex logic
/*
 * This function handles the authentication flow:
 * 1. Validates email format
 * 2. Checks if user exists in Firebase
 * 3. Creates new user if needed
 */
```

## Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

### Types
- `feat:` - A new feature
- `fix:` - A bug fix
- `refactor:` - Code refactoring without feature changes
- `style:` - Formatting, missing semicolons, etc.
- `docs:` - Documentation updates
- `test:` - Adding or updating tests

### Examples
```
feat: Add dark mode theme customization
fix: Resolve watchlist not persisting on page reload
refactor: Simplify MovieCard component logic
docs: Update Firebase setup instructions
```

## Types of Contributions

### 🐛 Bug Reports
- Use the bug report template
- Provide steps to reproduce
- Include expected vs actual behavior
- Attach screenshots if relevant

### ✨ Feature Requests
- Clearly describe the feature
- Explain the use case
- Provide mockups if it's UI-related
- Consider implementation complexity

### 📚 Documentation
- Fix typos and clarify instructions
- Add examples and use cases
- Update API documentation
- Improve README sections

### 🎨 UI/UX Improvements
- Start with an issue discussion
- Provide mockups or prototypes
- Test across different devices
- Consider accessibility

### 🔧 Code Quality
- Fix linting errors
- Refactor complex code
- Add error handling
- Optimize performance

## Pull Request Process

1. **Update your branch:**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Push your changes:**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create PR on GitHub:**
   - Fill in the PR template
   - Link related issues
   - Request reviewers if needed

4. **Address feedback:**
   - Make requested changes
   - Commit with meaningful messages
   - Push updates

5. **Merge:**
   - Merge when approved
   - Delete your branch

## Development Tips

### Hot Reload
Changes automatically reload during `npm run dev`

### Debugging
```typescript
// Use React DevTools browser extension
// Use console for quick debugging
console.log('Debug value:', value);
```

### Firebase Testing
- Use Firebase Emulator for local testing
- Test with real data in staging
- Never use production data in development

### Performance
- Use React DevTools Profiler
- Check Lighthouse scores
- Optimize images and assets

## Questions?

- 📧 Email: abirintheloop@gmail.com
- 💬 WhatsApp: +880 130 408 2304
- 🐙 GitHub Issues: Ask in issues
- 🌐 Portfolio: https://toiral-development.web.app

---

## Thank You!

Your contributions make DramaPlay better for everyone. Happy coding! 🚀
