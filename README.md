# SplitWise - Bill Splitting App

A modern, cross-platform mobile app for splitting bills among friends, family, and groups. Built with React Native Expo, TypeScript, and enhanced with beautiful animations, accessibility features, and robust business logic.

![Build Status](https://github.com/yourusername/splitwise/workflows/CI/badge.svg)
![Coverage](https://codecov.io/gh/yourusername/splitwise/branch/main/graph/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Features

### Core Functionality
- **Smart Bill Upload**: Take photos or upload images of bills with automatic OCR text extraction
- **Easy Item Assignment**: Drag-and-drop or tap to assign items to group members
- **Flexible Split Options**: Equal splits, custom amounts, or percentage-based splitting
- **Payment Integration**: Generate UPI payment links for easy settlement
- **Group Management**: Create and manage groups for recurring expense sharing
- **Settlement Tracking**: Track who owes whom and payment status

### User Experience
- **Beautiful UI**: Modern, clean design with dark/light theme support
- **Smooth Animations**: Thoughtful micro-interactions and transitions
- **Accessibility**: Full VoiceOver support and proper contrast ratios
- **Responsive Design**: Optimized for phones and tablets
- **Offline Support**: Works offline with data sync when connected

### Enhanced Features
- **Advanced State Management**: Zustand with AsyncStorage persistence
- **React Native Paper Integration**: Material Design components
- **Reanimated Animations**: Smooth, performant animations throughout
- **Push Notifications**: Payment reminders and bill notifications
- **Error Boundaries**: Graceful error handling and recovery
- **Skeleton Loaders**: Beautiful loading states during data fetching
- **Comprehensive Testing**: Unit, integration, and E2E tests

## 🏗️ Architecture

### State Management
The app uses **Zustand** for global state management with the following stores:
- `authStore`: User authentication and profile management
- `billStore`: Bills, groups, and settlements with AsyncStorage persistence
- `themeStore`: Theme preferences with system theme support

### Folder Structure
```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx       # Enhanced with animations and accessibility
│   ├── Card.tsx         # Elevation support and press animations
│   ├── Avatar.tsx       # Image fallback and size variants
│   ├── Input.tsx        # Form validation and error states
│   ├── ListItem.tsx     # Flexible list component
│   ├── LoadingSpinner.tsx
│   ├── SkeletonLoader.tsx
│   └── ErrorBoundary.tsx
├── stores/             # Zustand stores
│   ├── authStore.ts
│   ├── billStore.ts
│   └── themeStore.ts
├── context/            # React Context (theme only)
│   └── ThemeContext.tsx
├── features/           # Business logic and UI for key features
│   ├── ocr/            # OCR processing with retry logic
│   ├── split/          # Advanced split calculations
│   ├── payment/        # UPI payment integration
│   └── notifications/  # Push notification service
├── hooks/              # Custom hooks
├── test/               # Test setup and utilities
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
├── theme/              # Design system (colors, spacing, typography)
│   ├── colors.ts       # Enhanced color system with elevation
│   ├── spacing.ts      # Spacing, border radius, and touch targets
│   ├── typography.ts   # Inter + Roboto font system
│   └── index.ts
├── mocks/              # Mock data for development
└── services/           # API and external service integrations (deprecated)
```

### Tech Stack
- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router with tab-based navigation
- **State Management**: Zustand with AsyncStorage persistence
- **UI Library**: React Native Paper with custom theming
- **Styling**: StyleSheet with comprehensive design system
- **Animations**: React Native Reanimated
- **Icons**: Lucide React Native
- **Image Handling**: Expo Image Picker
- **Notifications**: Expo Notifications
- **Testing**: Jest + React Native Testing Library

## 🎨 Design System

### Colors
- **Primary**: #6B5BFF (purple-blue accent)
- **Secondary**: #F5F6FA (soft gray background)
- **Text**: #1F1F1F (dark) / #FAFAFA (light)
- **Status Colors**: Success, warning, error, and info states
- **Elevation**: 5-level elevation system for depth

### Typography
- **Headlines**: Inter (700, 600, 500 weights)
- **Body Text**: Roboto (400, 500 weights)
- **Scale**: 24/20/18/16/14/12px with proper line heights

### Spacing & Layout
- **Grid**: 8px base unit (4, 8, 16, 24, 32, 48, 64px)
- **Border Radius**: 4, 8, 12, 16, 24px, full
- **Touch Targets**: Minimum 44dp with proper hit slop
- **Elevation**: Shadow system with 5 levels

## 📱 Screens

### Screen Component Matrix

| Screen | Props | Features | Test ID |
|--------|-------|----------|---------|
| HomeScreen | - | Dashboard, quick actions | `home-screen` |
| AuthScreen | - | Sign in/up with validation | `auth-screen` |
| UploadScreen | - | Camera/gallery with OCR | `upload-screen` |
| AssignScreen | `imageUri` | Item assignment UI | `assign-screen` |
| SplitResultScreen | - | Payment links and settlements | `split-result-screen` |
| GroupsScreen | - | Group management | `groups-screen` |
| BillsScreen | - | Bill history and status | `bills-screen` |
| SettingsScreen | - | Profile and preferences | `settings-screen` |

### Authentication
- **Welcome Screen**: App introduction and sign-in options
- **Sign In/Up**: Email/password authentication with form validation

### Main App (Tab Navigation)
- **Home**: Dashboard with recent bills and quick actions
- **Groups**: Manage groups and view group-specific bills
- **Bills**: List all bills with status filtering
- **Settings**: Profile, notifications, and theme preferences

### Modal Screens
- **Upload Bill**: Camera integration and image selection
- **Assign Items**: OCR results with member assignment interface
- **Split Results**: Settlement calculations and payment links

## 🛠️ Development

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Getting Started
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for web
npm run build:web
```

### Testing
```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

#### Test Structure
- **Unit Tests**: Component and utility function testing with Jest
- **Integration Tests**: Feature flow testing with React Native Testing Library
- **E2E Tests**: Full user journey testing with Detox (planned)
- **Accessibility Tests**: VoiceOver and contrast validation

### Code Quality
- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Code linting with React Native rules
- **Prettier**: Code formatting
- **Test IDs**: All interactive elements have test identifiers
- **Error Boundaries**: Comprehensive error handling
- **Performance**: Optimized with React.memo and useMemo where needed

## 🔧 Configuration

### Environment Variables
```
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_OCR_API_KEY=your_ocr_api_key
```

### Permissions
- **Camera**: Required for bill photo capture
- **Photo Library**: Required for image selection
- **Notifications**: Optional for payment reminders

### Theme Configuration
The app supports automatic theme switching based on system preferences:
- Light theme with purple accent (#6B5BFF)
- Dark theme with elevated surfaces
- Persistent user preference storage
- Smooth theme transitions

## 📦 Deployment

### CI/CD Pipeline
The project includes a comprehensive GitHub Actions workflow:
- **Linting**: ESLint and TypeScript checks
- **Testing**: Jest with coverage reporting
- **Building**: Expo web and native builds
- **Coverage**: Codecov integration

### Development Build
```bash
eas build --profile development
```

### Production Build
```bash
eas build --profile production
```

### App Store Submission
- Configure app.json with proper metadata
- Generate required assets (icons, splash screens)
- Submit through EAS Submit

## 🧪 Testing Guide

### Component Testing
```typescript
// Example component test
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';

test('button calls onPress when pressed', () => {
  const mockOnPress = jest.fn();
  const { getByRole } = render(
    <Button label="Test" onPress={mockOnPress} />
  );
  
  fireEvent.press(getByRole('button'));
  expect(mockOnPress).toHaveBeenCalled();
});
```

### Business Logic Testing
```typescript
// Example service test
import { splitService } from '../splitService';

test('calculates equal split correctly', () => {
  const result = splitService.calculateSplit(items, users, '1', {
    method: 'equal'
  });
  
  expect(result.calculations).toHaveLength(3);
  expect(result.summary.splitEvenly).toBe(true);
});
```

### Accessibility Testing
All components include proper accessibility labels and roles:
- `accessibilityLabel` for screen readers
- `accessibilityRole` for semantic meaning
- `accessibilityState` for dynamic states
- Minimum touch target sizes (44dp)
- High contrast ratios (≥4.5:1)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with proper tests
4. Submit a pull request

### Code Style
- Use TypeScript for all new code
- Follow the established folder structure
- Add proper accessibility labels
- Include test IDs for interactive elements
- Write unit tests for utility functions
- Use Prettier for code formatting
- Follow the component and hook naming conventions
- Add JSDoc comments for complex functions

### Pull Request Guidelines
- Include tests for new features
- Update documentation as needed
- Ensure CI pipeline passes
- Add screenshots for UI changes
- Follow semantic commit messages

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing development platform
- [React Native Paper](https://reactnativepaper.com/) for Material Design components
- [Zustand](https://github.com/pmndrs/zustand) for simple state management
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) for smooth animations
- [Lucide](https://lucide.dev/) for beautiful icons

## 🔮 Future Enhancements

- **Multi-currency Support**: Handle different currencies and exchange rates
- **Receipt Scanning**: Advanced OCR with itemized receipt parsing
- **Payment Integrations**: Venmo, PayPal, Stripe Connect
- **Expense Analytics**: Spending insights and reports
- **Recurring Bills**: Automatic bill splitting for subscriptions
- **Chat Integration**: In-app messaging for bill discussions
- **Export Features**: PDF receipts and expense reports
- **Offline Mode**: Full offline functionality with sync
- **Voice Commands**: Voice-activated bill creation
- **AR Receipt Scanning**: Augmented reality bill capture
- **Smart Categorization**: AI-powered expense categorization
- **Social Features**: Friend recommendations and social sharing

---

**Built with ❤️ using React Native Expo and TypeScript**