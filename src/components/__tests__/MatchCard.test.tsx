import React from 'react';
import { render, screen } from '@testing-library/react';
import { MatchCard } from '../MatchCard';
import { Match } from '@/types/match';

const createMockMatch = (overrides: Partial<Match> = {}): Match => ({
  id: 'test-match',
  name: 'FK Tyumen - Luch-Energiya',
  competitionId: 'comp1',
  competition: 'Football National League',
  countryId: 'country1',
  country: 'Russia',
  timestamp: 1470484800,
  date: '06.08.2016',
  time: '12:00',
  status: {
    code: 100,
    type: 'notstarted',
  },
  round: { round: 6 },
  homeTeam: {
    id: 1,
    name: 'FK Tyumen',
    slug: 'fk-tyumen',
    gender: 'M',
    subTeams: [],
  },
  awayTeam: {
    id: 2,
    name: 'Luch-Energiya',
    slug: 'luch-energiya',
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

describe('MatchCard', () => {
  describe('Match Status Display', () => {
    it('shows ENDED badge for finished matches with FT indicator', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'finished' },
        homeScore: { current: 2, period1: 1, normaltime: 2 },
        awayScore: { current: 0, period1: 0, normaltime: 0 },
        liveStatus: 'FT',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('ENDED')).toBeInTheDocument();
      expect(screen.getByText('FT')).toBeInTheDocument();
    });

    it('shows LIVE badge for matches in progress with minute display', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'inprogress' },
        homeScore: { current: 1, period1: 0, normaltime: 0 },
        liveStatus: '32',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('LIVE')).toBeInTheDocument();
      expect(screen.getByText('32')).toBeInTheDocument(); // Prime added via CSS
    });

    it('shows LIVE badge for half-time with HT indicator', () => {
      const match = createMockMatch({
        status: { code: 31, type: 'inprogress' },
        homeScore: { current: 1, period1: 1, normaltime: 0 },
        awayScore: { current: 1, period1: 1, normaltime: 0 },
        liveStatus: 'HT',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('LIVE')).toBeInTheDocument();
      expect(screen.getByText('HT')).toBeInTheDocument();
    });

    it('shows CANCELLED badge for cancelled matches', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'canceled' },
        liveStatus: '',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('CANCELLED')).toBeInTheDocument();
    });

    it('shows date and time for upcoming matches', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'notstarted' },
        timestamp: 1470484800, // Aug 6, 2016 14:00 UTC
      });

      render(<MatchCard match={match} />);
      
      // Should display formatted date/time
      expect(screen.getByText(/AUG/)).toBeInTheDocument();
      expect(screen.queryByText('LIVE')).not.toBeInTheDocument();
      expect(screen.queryByText('ENDED')).not.toBeInTheDocument();
    });
  });

  describe('Score Display', () => {
    it('displays correct scores for finished match', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'finished' },
        homeScore: { current: 3, period1: 1, normaltime: 3 },
        awayScore: { current: 2, period1: 1, normaltime: 2 },
        liveStatus: 'FT',
      });

      const { container } = render(<MatchCard match={match} />);
      
      // Check for score presence in score container
      expect(container.textContent).toContain('3');
      expect(container.textContent).toContain('2');
    });

    it('displays 0-0 for upcoming matches', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'notstarted' },
      });

      const { container } = render(<MatchCard match={match} />);
      
      expect(container.textContent).toMatch(/0.*-.*0/);
    });

    it('handles null/undefined scores gracefully', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'notstarted' },
        homeScore: { current: null as unknown as number, period1: 0, normaltime: 0 },
        awayScore: { current: null as unknown as number, period1: 0, normaltime: 0 },
      });

      const { container } = render(<MatchCard match={match} />);
      
      // Should default to 0
      expect(container.textContent).toMatch(/0.*-.*0/);
    });
  });

  describe('Live Match Variations', () => {
    it('handles injury time notation (45+2)', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'inprogress' },
        homeScore: { current: 1, period1: 0, normaltime: 0 },
        liveStatus: '45+2',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('LIVE')).toBeInTheDocument();
      expect(screen.getByText('45+2')).toBeInTheDocument(); // Prime added via CSS
    });

    it('handles late match time (90+)', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'inprogress' },
        homeScore: { current: 2, period1: 1, normaltime: 0 },
        liveStatus: '90+',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('90+')).toBeInTheDocument(); // Prime added via CSS
    });

    it('handles early match time (5 minutes)', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'inprogress' },
        homeScore: { current: 1, period1: 0, normaltime: 0 },
        liveStatus: '5',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('5')).toBeInTheDocument(); // Prime added via CSS
    });
  });

  describe('Team and Competition Information', () => {
    it('displays both team names', () => {
      const match = createMockMatch({
        homeTeam: { id: 1, name: 'Manchester United', slug: 'man-utd', gender: 'M', subTeams: [] },
        awayTeam: { id: 2, name: 'Liverpool FC', slug: 'liverpool', gender: 'M', subTeams: [] },
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('Manchester United')).toBeInTheDocument();
      expect(screen.getByText('Liverpool FC')).toBeInTheDocument();
    });

    it('displays competition and country', () => {
      const match = createMockMatch({
        country: 'England',
        competition: 'Premier League',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('England')).toBeInTheDocument();
      expect(screen.getByText('Premier League')).toBeInTheDocument();
    });

    it('formats country name in uppercase', () => {
      const match = createMockMatch({
        country: 'Spain',
      });

      render(<MatchCard match={match} />);
      
      // Country should be styled with text-transform: uppercase
      expect(screen.getByText('Spain')).toBeInTheDocument();
    });
  });

  describe('Circle Indicator', () => {
    it('renders SVG circle for all match states', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'inprogress' },
        liveStatus: '45',
      });

      const { container } = render(<MatchCard match={match} />);
      
      // Check for SVG elements
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
      expect(svg?.querySelector('circle')).toBeInTheDocument();
    });

    it('shows FT text in circle for finished matches', () => {
      const match = createMockMatch({
        status: { code: 100, type: 'finished' },
        liveStatus: 'FT',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('FT')).toBeInTheDocument();
    });

    it('shows HT text in circle for half-time', () => {
      const match = createMockMatch({
        status: { code: 31, type: 'inprogress' },
        liveStatus: 'HT',
      });

      render(<MatchCard match={match} />);
      
      expect(screen.getByText('HT')).toBeInTheDocument();
    });

    it('does not add prime symbol to HT', () => {
      const match = createMockMatch({
        status: { code: 31, type: 'inprogress' },
        liveStatus: 'HT',
      });

      const { container } = render(<MatchCard match={match} />);
      
      // HT should not have prime symbol appended
      expect(container.textContent).not.toContain("HT'");
    });
  });
});

