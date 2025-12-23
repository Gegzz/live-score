import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Filter } from '@/components/Filter';
import { FilterCounts } from '@/types/match';

const mockCounts: FilterCounts = {
  all: 10,
  result: 5,
  live: 2,
  upcoming: 3,
};

describe('Filter', () => {
  it('renders all filter options', () => {
    const mockOnFilterChange = jest.fn();
    
    render(
      <Filter
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Result')).toBeInTheDocument();
    expect(screen.getByText('Live')).toBeInTheDocument();
    expect(screen.getByText('Upcoming')).toBeInTheDocument();
  });

  it('displays correct counts for each filter', () => {
    const mockOnFilterChange = jest.fn();
    
    render(
      <Filter
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('calls onFilterChange when a filter is clicked', () => {
    const mockOnFilterChange = jest.fn();
    
    render(
      <Filter
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    const liveButton = screen.getByText('Live').closest('button');
    if (liveButton) {
      fireEvent.click(liveButton);
    }
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('live');
  });

  it('highlights the active filter', () => {
    const mockOnFilterChange = jest.fn();
    
    const { rerender } = render(
      <Filter
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    const allButton = screen.getByText('All').closest('button');
    expect(allButton).toHaveStyle('background: #e8e8e8');
    
    rerender(
      <Filter
        activeFilter="live"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    const liveButton = screen.getByText('Live').closest('button');
    expect(liveButton).toHaveStyle('background: #e8e8e8');
  });

  it('allows switching between different filters', () => {
    const mockOnFilterChange = jest.fn();
    
    render(
      <Filter
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );
    
    const resultButton = screen.getByText('Result').closest('button');
    if (resultButton) {
      fireEvent.click(resultButton);
    }
    expect(mockOnFilterChange).toHaveBeenCalledWith('result');
    
    const upcomingButton = screen.getByText('Upcoming').closest('button');
    if (upcomingButton) {
      fireEvent.click(upcomingButton);
    }
    expect(mockOnFilterChange).toHaveBeenCalledWith('upcoming');
  });
});

