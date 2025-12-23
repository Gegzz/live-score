# Live Score App

A modern, responsive live-score website built with Next.js, TypeScript, React, and Styled Components. This application displays football match data with real-time status updates and provides filtering capabilities.

> **Note**: This project is a solution to the Frontend Coding Challenge, implementing all requirements including responsive design, filtering functionality, and comprehensive test coverage.

## Features

- **Real-time Match Display**: Shows matches with different statuses (Live, Upcoming, Finished, Cancelled)
- **Smart Filtering**: Filter matches by status with live count updates
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, dark-themed interface with smooth animations
- **TypeScript**: Full type safety throughout the application
- **Tested**: Comprehensive test coverage using Jest and React Testing Library

## Tech Stack

- **Framework**: Next.js 16.1.0
- **Language**: TypeScript 5
- **UI Library**: React 19
- **Styling**: Styled Components 6.1
- **HTTP Client**: Axios
- **Testing**: Jest + React Testing Library
- **Font**: Barlow (Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd live-score-app
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

#### Development Mode

To start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

#### Production Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Linting

To run ESLint:
```bash
npm run lint
```

## Project Structure

```
live-score-app/
├── public/
│   └── data/
│       └── sports.json          # Match data
├── src/
│   ├── components/
│   │   ├── __tests__/           # Component tests
│   │   │   ├── MatchCard.test.tsx
│   │   │   └── Filter.test.tsx
│   │   ├── MatchCard.tsx        # Match card component
│   │   └── Filter.tsx           # Filter component
│   ├── pages/
│   │   ├── _app.tsx             # App wrapper
│   │   ├── _document.tsx        # HTML document with SSR & font imports
│   │   └── index.tsx            # Main page
│   ├── types/
│   │   ├── match.ts             # TypeScript type definitions
│   │   └── jest-dom.d.ts        # Jest DOM type extensions
│   ├── constants/
│   │   └── theme.ts             # Centralized theme constants
│   ├── utils/
│   │   └── dateFormatter.ts     # Date/time utility functions
│   └── __tests__/
│       └── pages/
│           └── index.test.tsx   # Integration tests
├── jest.config.js               # Jest configuration
├── jest.setup.js                # Jest setup file
├── next.config.ts               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
├── CODE_QUALITY.md              # Code quality documentation
└── package.json                 # Dependencies and scripts
```

## Features Breakdown

### Match Statuses

The application handles four different match statuses as specified in the requirements:

1. **CANCELLED (canceled)**: Displays cancelled status with 0-0 score
2. **PRE-MATCH (notstarted)**: Displays match date and time instead of scores
3. **LIVE (inprogress)**: Shows current score with live minute indicator and animated circular progress indicator
4. **FULLTIME (finished)**: Shows final score with "FT" indicator in a filled circle. For half-time matches, displays "HT" with a half-filled circle (50% progress)

### Filtering System

The filter panel shows four options:
- **All**: Displays all matches
- **Result**: Shows only finished matches
- **Live**: Shows only matches in progress
- **Upcoming**: Shows only upcoming matches

Each filter displays a real-time count of matches in that category.

### Responsive Design

The application is fully responsive with breakpoints at:
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

On mobile devices, the filter panel stacks above the match list for better usability.

## Data Format

The application expects match data in the following format:

```json
{
  "id": "unique-id",
  "name": "Team A - Team B",
  "competition": "League Name",
  "country": "Country Name",
  "timestamp": 1470484800,
  "status": {
    "type": "inprogress|notstarted|finished|cancelled"
  },
  "homeTeam": {
    "id": 1,
    "name": "Team A"
  },
  "awayTeam": {
    "id": 2,
    "name": "Team B"
  },
  "homeScore": {
    "current": 0
  },
  "awayScore": {
    "current": 0
  },
  "liveStatus": "FT|HT|32'|etc"
}
```

## Customization

### Styling

The application uses a centralized theme system for consistent styling. All colors, spacing, typography, and breakpoints are defined in `src/constants/theme.ts`. To customize the design:

- **Colors**: Modify `colors` object in `src/constants/theme.ts`
- **Spacing**: Modify `spacing` object in `src/constants/theme.ts`
- **Typography**: Modify `typography` object in `src/constants/theme.ts`
- **Breakpoints**: Modify `breakpoints` object in `src/constants/theme.ts`

All styled components automatically use these theme constants, ensuring consistency across the application.

### Adding New Filters

To add new filters, update the following files:
1. `src/types/match.ts` - Add new filter type
2. `src/components/Filter.tsx` - Add new filter button
3. `src/pages/index.tsx` - Add filter logic

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Data Source

The match data is sourced from the [Spinbet Frontend Interview Test](https://github.com/spinbet/fe-interview-test) repository:
- **Data**: [sports.json](https://github.com/spinbet/fe-interview-test/blob/master/data/sports.json)
- **Design References**: [Media Files](https://github.com/spinbet/fe-interview-test/tree/master/media)

The data file (`sports.json`) is included in `public/data/` directory for local development.

## Acknowledgments

- Match data and design references provided by [Spinbet Frontend Interview Test](https://github.com/spinbet/fe-interview-test)
- Font: [Barlow](https://fonts.google.com/specimen/Barlow) by Google Fonts
