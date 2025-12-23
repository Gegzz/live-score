import React from 'react';
import styled from 'styled-components';
import { FilterType, FilterCounts } from '@/types/match';
import { colors, spacing, typography, breakpoints } from '@/constants/theme';

interface FilterProps {
  activeFilter: FilterType;
  counts: FilterCounts;
  onFilterChange: (filter: FilterType) => void;
}

const FilterContainer = styled.div`
  background: ${colors.background.white};
  border-radius: 8px;
  padding: ${spacing.xxxl};
  margin-bottom: ${spacing.xxxl};
  
  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.xl};
    margin-bottom: ${spacing.xl};
  }
`;

const Title = styled.h2`
  font-size: ${typography.fontSize.xxxxl};
  font-weight: 600;
  margin: 0 0 ${spacing.xxxl} 0;
  color: ${colors.text.tertiary};
  font-family: ${typography.fontFamily};
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.xxxl};
    margin-bottom: ${spacing.xl};
  }
`;

const FilterList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

const FilterItem = styled.button<{ $active: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.xxl} ${spacing.xxxl};
  background: ${props => props.$active ? colors.ui.active : 'transparent'};
  border: none;
  cursor: pointer;
  transition: background 0.2s;
  font-family: ${typography.fontFamily};
  
  &:hover {
    background: ${colors.ui.hover};
  }
  
  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.xl} ${spacing.xxl};
  }
`;

const FilterLabel = styled.span`
  font-size: ${typography.fontSize.xxl};
  font-weight: 500;
  color: ${colors.text.tertiary};
  text-align: left;
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.xl};
  }
`;

const FilterCount = styled.span`
  font-size: ${typography.fontSize.lg};
  font-weight: 600;
  color: ${colors.text.primary};
  background: ${colors.text.tertiary};
  padding: ${spacing.md} ${spacing.xl};
  border-radius: 4px;
  min-width: 40px;
  text-align: center;
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.md};
    padding: ${spacing.sm} ${spacing.lg};
    min-width: 32px;
  }
`;

export const Filter: React.FC<FilterProps> = ({ activeFilter, counts, onFilterChange }) => {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'result', label: 'Result' },
    { key: 'live', label: 'Live' },
    { key: 'upcoming', label: 'Upcoming' },
  ];

  return (
    <FilterContainer>
      <Title>Filters</Title>
      <FilterList>
        {filters.map(filter => (
          <FilterItem
            key={filter.key}
            $active={activeFilter === filter.key}
            onClick={() => onFilterChange(filter.key)}
          >
            <FilterLabel>{filter.label}</FilterLabel>
            <FilterCount>{counts[filter.key]}</FilterCount>
          </FilterItem>
        ))}
      </FilterList>
    </FilterContainer>
  );
};

