import React from 'react';
import styled from 'styled-components';
import { Match } from '@/types/match';
import { formatMatchDateTime, parseMatchMinute, calculateMatchProgress } from '@/utils/dateFormatter';
import { colors, spacing, typography, breakpoints } from '@/constants/theme';

interface MatchCardProps {
  match: Match;
}

// Constants
const CIRCLE_RADIUS = 28.5;
const CIRCLE_SIZE = 64;
const CIRCLE_SIZE_MOBILE = 56;
const CIRCLE_CENTER = 32;
const MATCH_DURATION = 90;
const HALF_TIME_MINUTE = 45;
const HALF_TIME_PROGRESS = 0.5;
const FULL_TIME_PROGRESS = 1;

// Status color mapping utility
const getStatusColor = (status: string): string => {
  switch (status) {
    case 'finished': return colors.status.finished;
    case 'inprogress': return colors.status.live;
    case 'canceled': return colors.status.cancelled;
    default: return colors.text.secondary;
  }
};

const Card = styled.div`
  background: ${colors.background.secondary};
  border-radius: 8px;
  padding: ${spacing.xxxl};
  margin-bottom: ${spacing.xl};
  color: ${colors.text.primary};
  font-family: ${typography.fontFamily};
  
  @media (max-width: ${breakpoints.mobile}) {
    padding: ${spacing.xl};
    margin-bottom: 12px;
  }
`;

const Country = styled.div`
  font-size: ${typography.fontSize.xs};
  text-transform: uppercase;
  color: ${colors.text.secondary};
  letter-spacing: 1px;
  margin-bottom: ${spacing.xs};
  text-align: center;
  font-weight: 500;
`;

const Competition = styled.div`
  font-size: ${typography.fontSize.lg};
  font-weight: 500;
  margin-bottom: 12px;
  text-align: center;

  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.md};
  }
`;

const StatusBadge = styled.div<{ $status: string }>`
  font-size: ${typography.fontSize.xs};
  letter-spacing: 0.5px;
  margin-bottom: ${spacing.xxxl};
  text-align: center;
  color: ${props => getStatusColor(props.$status)};
  text-transform: uppercase;
`;

const ScoreContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: ${typography.fontSize.xxxxxl};
  font-weight: 300;
  justify-content: center;
  margin: ${spacing.xxxl} 0;
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.xxxxl};
    margin: ${spacing.xl} 0;
  }
`;

const Dash = styled.span`
  margin: 0 ${spacing.xs};
  
  @media (max-width: ${breakpoints.mobile}) {
    margin: 0 2px;
  }
`;

const TeamsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${spacing.xxxl};
  
  @media (max-width: ${breakpoints.mobile}) {
    margin-top: ${spacing.xl};
  }
`;

const Team = styled.div`
  font-size: ${typography.fontSize.md};
  font-weight: 400;
  flex: 1;
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.sm};
  }
  
  &:first-child {
    text-align: right;
    margin-right: ${spacing.xxxl};
    
    @media (max-width: ${breakpoints.mobile}) {
      margin-right: ${spacing.lg};
    }
  }
  
  &:last-child {
    text-align: left;
    margin-left: ${spacing.xxxl};
    
    @media (max-width: ${breakpoints.mobile}) {
      margin-left: ${spacing.lg};
    }
  }
`;

// Unified circle container for all status types
const StatusCircle = styled.div`
  width: ${CIRCLE_SIZE}px;
  height: ${CIRCLE_SIZE}px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: ${breakpoints.mobile}) {
    width: ${CIRCLE_SIZE_MOBILE}px;
    height: ${CIRCLE_SIZE_MOBILE}px;
  }
`;

const CircleSvg = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

const CircleBase = styled.circle<{ $strokeColor: string }>`
  fill: none;
  stroke: ${props => props.$strokeColor};
  stroke-width: 3;
`;

const CircleProgress = styled.circle<{ $progress: number }>`
  fill: none;
  stroke: ${colors.status.finished};
  stroke-width: 3;
  stroke-linecap: butt;
  stroke-dasharray: ${() => {
    const circumference = 2 * Math.PI * CIRCLE_RADIUS;
    return circumference;
  }};
  stroke-dashoffset: ${props => {
    const circumference = 2 * Math.PI * CIRCLE_RADIUS;
    return circumference * (1 - props.$progress);
  }};
  transition: stroke-dashoffset 0.3s ease;
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
`;

const StatusText = styled.div<{ $color: string; $addPrime?: boolean }>`
  position: relative;
  z-index: 1;
  font-size: ${typography.fontSize.sm};
  font-weight: 500;
  color: ${props => props.$color};
  
  ${props => props.$addPrime && `
    &::after {
      content: "′";
      position: absolute;
    }
  `}
  
  @media (max-width: ${breakpoints.mobile}) {
    font-size: ${typography.fontSize.xs};
  }
`;

export const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const getStatusLabel = () => {
    if (match.status.type === 'canceled') return 'CANCELLED';
    if (match.status.type === 'finished') return 'ENDED';
    if (match.status.type === 'inprogress') return 'LIVE';
    if (match.status.type === 'notstarted') return formatMatchDateTime(match.timestamp);
    return '';
  };

  const getMatchMinute = (liveStatus: string): number => {
    // If liveStatus includes "HT", treat as half-time (45 minutes)
    if (liveStatus.includes("HT")) return HALF_TIME_MINUTE;
    // Parse minute from strings like "32'", "45+2", "60+"
    return parseMatchMinute(liveStatus);
  };

  const renderStatusIndicator = () => {
    const { status, liveStatus } = match;
    
    // Finished match (FT, HT, etc.)
    if (status.type === 'finished') {
      const isHalfTime = liveStatus === 'HT';
      const progress = isHalfTime ? HALF_TIME_PROGRESS : FULL_TIME_PROGRESS;
      
      return (
        <StatusCircle>
          <CircleSvg viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}>
            <CircleBase cx={CIRCLE_CENTER} cy={CIRCLE_CENTER} r={CIRCLE_RADIUS} $strokeColor={colors.background.tertiary} />
            <CircleProgress cx={CIRCLE_CENTER} cy={CIRCLE_CENTER} r={CIRCLE_RADIUS} $progress={progress} />
          </CircleSvg>
          <StatusText $color={colors.status.finished}>{liveStatus}</StatusText>
        </StatusCircle>
      );
    }
    
    // Live match with circular progress
    if (status.type === 'inprogress') {
      const minute = getMatchMinute(liveStatus);
      const progress = calculateMatchProgress(minute, MATCH_DURATION);
      const isHalfTime = liveStatus.includes("HT");
      
      return (
        <StatusCircle>
          <CircleSvg viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}>
            <CircleBase cx={CIRCLE_CENTER} cy={CIRCLE_CENTER} r={CIRCLE_RADIUS} $strokeColor={colors.background.tertiary} />
            <CircleProgress cx={CIRCLE_CENTER} cy={CIRCLE_CENTER} r={CIRCLE_RADIUS} $progress={progress} />
          </CircleSvg>
          <StatusText $color={isHalfTime ? colors.status.finished : colors.text.primary} $addPrime={!isHalfTime}>
            {liveStatus}
          </StatusText>
        </StatusCircle>
      );
    }
    
    // Empty circle for upcoming/cancelled matches
    return (
      <StatusCircle>
        <CircleSvg viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}>
          <CircleBase cx={CIRCLE_CENTER} cy={CIRCLE_CENTER} r={CIRCLE_RADIUS} $strokeColor={colors.ui.border} />
        </CircleSvg>
      </StatusCircle>
    );
  };

  return (
    <Card>
      <Country>{match.country}</Country>
      <Competition>{match.competition}</Competition>
      <StatusBadge $status={match.status.type}>
        {getStatusLabel()}
      </StatusBadge>

      <ScoreContainer>
        {match.homeScore.current ?? 0}
        <Dash>-</Dash>
        {match.awayScore.current ?? 0}
      </ScoreContainer>
      
      <TeamsContainer>
        <Team>{match.homeTeam.name}</Team>
        {renderStatusIndicator()}
        <Team>{match.awayTeam.name}</Team>
      </TeamsContainer>
    </Card>
  );
};

