import React, { useState, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { Match, FilterType, FilterCounts } from '@/types/match';
import { MatchCard } from '@/components/MatchCard';
import { Filter } from '@/components/Filter';
import { colors, spacing, typography, breakpoints, layout } from '@/constants/theme';
import axios from 'axios';

const Container = styled.div`
  min-height: 100vh;
  background: ${colors.background.primary};
  padding: ${spacing.xxxl};
  
  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.xl};
  }
`;

const ContentWrapper = styled.div`
  max-width: ${layout.maxWidth.container};
  margin: 0 auto;
  display: grid;
  grid-template-columns: ${layout.grid.filterColumn} 1fr;
  gap: ${spacing.xxxl};
  
  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
  
  @media (max-width: ${breakpoints.mobile}) {
    gap: ${spacing.xl};
  }
`;

const MatchesContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const NoMatches = styled.div`
  background: ${colors.background.secondary};
  border-radius: 8px;
  padding: ${spacing.xxxxxl} ${spacing.xxxl};
  text-align: center;
  color: ${colors.text.secondary};
  font-size: ${typography.fontSize.lg};
  font-family: ${typography.fontFamily};
  
  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.xxxxl} ${spacing.xl};
    font-size: ${typography.fontSize.md};
  }
`;

const Loading = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: ${typography.fontSize.xxl};
  font-weight: 600;
  font-family: ${typography.fontFamily};
  color: ${colors.text.primary};
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
  max-width: ${layout.maxWidth.loading};
  margin: 0 auto;
  padding: ${spacing.xxxl};
  border-radius: 8px;
`;

const ErrorMessage = styled.div`
  background: ${colors.status.error};
  border-radius: 8px;
  padding: ${spacing.xxxl};
  text-align: center;
  color: ${colors.text.primary};
  font-size: ${typography.fontSize.md};
  font-family: ${typography.fontFamily};
  margin-bottom: ${spacing.xxxl};
`;

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get('/data/sports.json');
        const data: Match[] = response.data;
        setMatches(data);
      } catch (err) {
        console.error('Error fetching matches:', err);
        setError('Failed to load matches. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const filteredMatches = useMemo(() => {
    switch (activeFilter) {
      case 'result':
        return matches.filter(match => match.status.type === 'finished');
      case 'live':
        return matches.filter(match => match.status.type === 'inprogress');
      case 'upcoming':
        return matches.filter(match => match.status.type === 'notstarted');
      default:
        return matches;
    }
  }, [matches, activeFilter]);

  const filterCounts = useMemo((): FilterCounts => {
    return {
      all: matches.length,
      result: matches.filter(match => match.status.type === 'finished').length,
      live: matches.filter(match => match.status.type === 'inprogress').length,
      upcoming: matches.filter(match => match.status.type === 'notstarted').length,
    };
  }, [matches]);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
  };

  if (loading) {
    return (
      <Container>
        <Loading>Loading matches...</Loading>
      </Container>
    )
  }

  return (
    <Container>
      <ContentWrapper>
        <Filter
          activeFilter={activeFilter}
          counts={filterCounts}
          onFilterChange={handleFilterChange}
        />
        <MatchesContainer>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          {filteredMatches.length === 0 ? (
            <NoMatches>No matches found for this filter.</NoMatches>
          ) : (
            filteredMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))
          )}
        </MatchesContainer>
      </ContentWrapper>
    </Container>
  );
}
