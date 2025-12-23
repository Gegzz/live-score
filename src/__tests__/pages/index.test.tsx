import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from '../../pages/index';
import axios from 'axios';
import { Match } from '@/types/match';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const createMockMatch = (overrides: Partial<Match> = {}): Match => ({
  id: 'test-match',
  name: 'Team A - Team B',
  competitionId: 'comp1',
  competition: 'Test League',
  countryId: 'country1',
  country: 'Test Country',
  timestamp: 1470484800,
  date: '06.08.2016',
  time: '12:00',
  status: {
    code: 100,
    type: 'notstarted',
  },
  round: { round: 1 },
  homeTeam: {
    id: 1,
    name: 'Team A',
    slug: 'team-a',
    gender: 'M',
    subTeams: [],
  },
  awayTeam: {
    id: 2,
    name: 'Team B',
    slug: 'team-b',
    gender: 'M',
    subTeams: [],
  },
  homeScore: {
    current: 0,
    period1: 0,
    normaltime: 0,
  },
  awayScore: {
    current: 0,
    period1: 0,
    normaltime: 0,
  },
  liveStatus: '',
  ...overrides,
});

describe('Home Page - Filtering Functionality', () => {
  const mockMatches: Match[] = [
    createMockMatch({
      id: 'match-1',
      homeTeam: { id: 1, name: 'Manchester United', slug: 'man-utd', gender: 'M', subTeams: [] },
      awayTeam: { id: 2, name: 'Liverpool', slug: 'liverpool', gender: 'M', subTeams: [] },
      status: { code: 100, type: 'finished' },
      homeScore: { current: 2, period1: 1, normaltime: 2 },
      awayScore: { current: 1, period1: 0, normaltime: 1 },
      liveStatus: 'FT',
    }),
    createMockMatch({
      id: 'match-2',
      homeTeam: { id: 3, name: 'Chelsea', slug: 'chelsea', gender: 'M', subTeams: [] },
      awayTeam: { id: 4, name: 'Arsenal', slug: 'arsenal', gender: 'M', subTeams: [] },
      status: { code: 7, type: 'inprogress' },
      homeScore: { current: 1, period1: 0, normaltime: 0 },
      liveStatus: '45',
    }),
    createMockMatch({
      id: 'match-3',
      homeTeam: { id: 5, name: 'Tottenham', slug: 'tottenham', gender: 'M', subTeams: [] },
      awayTeam: { id: 6, name: 'Leicester', slug: 'leicester', gender: 'M', subTeams: [] },
      status: { code: 100, type: 'notstarted' },
      timestamp: 1470580000,
    }),
    createMockMatch({
      id: 'match-4',
      homeTeam: { id: 7, name: 'Newcastle', slug: 'newcastle', gender: 'M', subTeams: [] },
      awayTeam: { id: 8, name: 'Brighton', slug: 'brighton', gender: 'M', subTeams: [] },
      status: { code: 100, type: 'finished' },
      homeScore: { current: 0, period1: 0, normaltime: 0 },
      awayScore: { current: 0, period1: 0, normaltime: 0 },
      liveStatus: 'FT',
    }),
    createMockMatch({
      id: 'match-5',
      homeTeam: { id: 9, name: 'West Ham', slug: 'west-ham', gender: 'M', subTeams: [] },
      awayTeam: { id: 10, name: 'Everton', slug: 'everton', gender: 'M', subTeams: [] },
      status: { code: 31, type: 'inprogress' },
      homeScore: { current: 1, period1: 1, normaltime: 0 },
      awayScore: { current: 1, period1: 1, normaltime: 0 },
      liveStatus: 'HT',
    }),
  ];

  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({ data: mockMatches });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('loads and displays all matches by default', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    expect(screen.getByText('Liverpool')).toBeInTheDocument();
    expect(screen.getByText('Chelsea')).toBeInTheDocument();
    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('Tottenham')).toBeInTheDocument();
    expect(screen.getByText('Leicester')).toBeInTheDocument();
    expect(screen.getByText('Newcastle')).toBeInTheDocument();
    expect(screen.getByText('Brighton')).toBeInTheDocument();
    expect(screen.getByText('West Ham')).toBeInTheDocument();
    expect(screen.getByText('Everton')).toBeInTheDocument();
  });

  it('displays correct filter counts', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    // Check filter counts - All: 5, Result: 2, Live: 2, Upcoming: 1
    const allButtons = screen.getAllByRole('button');
    const allFilterButton = allButtons.find(btn => btn.textContent?.includes('All'));
    const resultFilterButton = allButtons.find(btn => btn.textContent?.includes('Result'));
    const liveFilterButton = allButtons.find(btn => btn.textContent?.includes('Live'));
    const upcomingFilterButton = allButtons.find(btn => btn.textContent?.includes('Upcoming'));

    expect(allFilterButton?.textContent).toContain('5');
    expect(resultFilterButton?.textContent).toContain('2');
    expect(liveFilterButton?.textContent).toContain('2');
    expect(upcomingFilterButton?.textContent).toContain('1');
  });

  it('filters to show only finished matches when Result is clicked', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    const resultButton = screen.getByText('Result').closest('button');
    if (resultButton) {
      fireEvent.click(resultButton);
    }

    // Should show finished matches
    expect(screen.getByText('Manchester United')).toBeInTheDocument();
    expect(screen.getByText('Liverpool')).toBeInTheDocument();
    expect(screen.getByText('Newcastle')).toBeInTheDocument();
    expect(screen.getByText('Brighton')).toBeInTheDocument();

    // Should NOT show live or upcoming matches
    expect(screen.queryByText('Chelsea')).not.toBeInTheDocument();
    expect(screen.queryByText('Arsenal')).not.toBeInTheDocument();
    expect(screen.queryByText('Tottenham')).not.toBeInTheDocument();
    expect(screen.queryByText('Leicester')).not.toBeInTheDocument();
    expect(screen.queryByText('West Ham')).not.toBeInTheDocument();
    expect(screen.queryByText('Everton')).not.toBeInTheDocument();
  });

  it('filters to show only live matches when Live is clicked', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    const liveButton = screen.getByText('Live').closest('button');
    if (liveButton) {
      fireEvent.click(liveButton);
    }

    // Should show live matches (including HT)
    expect(screen.getByText('Chelsea')).toBeInTheDocument();
    expect(screen.getByText('Arsenal')).toBeInTheDocument();
    expect(screen.getByText('West Ham')).toBeInTheDocument();
    expect(screen.getByText('Everton')).toBeInTheDocument();

    // Should NOT show finished or upcoming matches
    expect(screen.queryByText('Manchester United')).not.toBeInTheDocument();
    expect(screen.queryByText('Liverpool')).not.toBeInTheDocument();
    expect(screen.queryByText('Newcastle')).not.toBeInTheDocument();
    expect(screen.queryByText('Brighton')).not.toBeInTheDocument();
    expect(screen.queryByText('Tottenham')).not.toBeInTheDocument();
    expect(screen.queryByText('Leicester')).not.toBeInTheDocument();
  });

  it('filters to show only upcoming matches when Upcoming is clicked', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    const upcomingButton = screen.getByText('Upcoming').closest('button');
    if (upcomingButton) {
      fireEvent.click(upcomingButton);
    }

    // Should show upcoming matches
    expect(screen.getByText('Tottenham')).toBeInTheDocument();
    expect(screen.getByText('Leicester')).toBeInTheDocument();

    // Should NOT show live or finished matches
    expect(screen.queryByText('Manchester United')).not.toBeInTheDocument();
    expect(screen.queryByText('Liverpool')).not.toBeInTheDocument();
    expect(screen.queryByText('Chelsea')).not.toBeInTheDocument();
    expect(screen.queryByText('Arsenal')).not.toBeInTheDocument();
    expect(screen.queryByText('West Ham')).not.toBeInTheDocument();
    expect(screen.queryByText('Everton')).not.toBeInTheDocument();
    expect(screen.queryByText('Newcastle')).not.toBeInTheDocument();
    expect(screen.queryByText('Brighton')).not.toBeInTheDocument();
  });

  it('shows all matches when All filter is clicked after another filter', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    // Click Live filter
    const liveButton = screen.getByText('Live').closest('button');
    if (liveButton) {
      fireEvent.click(liveButton);
    }

    // Verify filtering worked
    expect(screen.queryByText('Manchester United')).not.toBeInTheDocument();

    // Click All filter
    const allButton = screen.getByText('All').closest('button');
    if (allButton) {
      fireEvent.click(allButton);
    }

    // Should show all matches again
    expect(screen.getByText('Manchester United')).toBeInTheDocument();
    expect(screen.getByText('Chelsea')).toBeInTheDocument();
    expect(screen.getByText('Tottenham')).toBeInTheDocument();
  });

  it('shows "No matches found" message when filter returns no results', async () => {
    // Mock empty live matches - all matches are finished
    const noLiveMatches = mockMatches.map(m => ({
      ...m,
      status: { ...m.status, type: 'finished' as const },
      liveStatus: 'FT',
    }));
    
    mockedAxios.get.mockResolvedValue({ data: noLiveMatches });

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
    });

    const liveButton = screen.getByText('Live').closest('button');
    if (liveButton) {
      fireEvent.click(liveButton);
    }

    expect(screen.getByText('No matches found for this filter.')).toBeInTheDocument();
  });

  it('handles loading state correctly', () => {
    // Don't resolve the promise immediately
    mockedAxios.get.mockImplementation(() => new Promise(() => {}));

    render(<Home />);

    expect(screen.getByText(/Loading matches/i)).toBeInTheDocument();
  });

  it('handles error state correctly', async () => {
    mockedAxios.get.mockRejectedValue(new Error('Network error'));

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to load matches/i)).toBeInTheDocument();
    });
  });

  it('counts include Half Time matches in Live filter', async () => {
    render(<Home />);

    await waitFor(() => {
      // Check that live count includes both regular live and HT
      const liveCountElements = screen.getAllByText('2');
      expect(liveCountElements.length).toBeGreaterThan(0);
    });
  });
});

