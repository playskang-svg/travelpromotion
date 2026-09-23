import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CalendarDays,
  ExternalLink,
  PlaneLanding,
  PlaneTakeoff,
  Search,
  Users,
} from 'lucide-react';
import { buildTripComFlightUrl, FlightTripType } from '../data/tripcom';

const AIRPORTS = [
  { code: 'SEL', label: '서울' },
  { code: 'PUS', label: '부산' },
  { code: 'CJU', label: '제주' },
  { code: 'TAE', label: '대구' },
  { code: 'CJJ', label: '청주' },
  { code: 'TYO', label: '도쿄' },
  { code: 'OSA', label: '오사카' },
  { code: 'FUK', label: '후쿠오카' },
  { code: 'SPK', label: '삿포로' },
  { code: 'OKA', label: '오키나와' },
  { code: 'DAD', label: '다낭' },
  { code: 'HAN', label: '하노이' },
  { code: 'DPS', label: '발리(덴파사르)' },
  { code: 'BKK', label: '방콕' },
  { code: 'HKG', label: '홍콩' },
  { code: 'TPE', label: '타이베이' },
  { code: 'SIN', label: '싱가포르' },
  { code: 'PAR', label: '파리' },
] as const;

const POPULAR_ROUTES = [
  { label: '서울 → 도쿄', origin: 'SEL', destination: 'TYO' },
  { label: '서울 → 오사카', origin: 'SEL', destination: 'OSA' },
  { label: '서울 → 후쿠오카', origin: 'SEL', destination: 'FUK' },
  { label: '부산 → 도쿄', origin: 'PUS', destination: 'TYO' },
  { label: '서울 → 다낭', origin: 'SEL', destination: 'DAD' },
  { label: '서울 → 하노이', origin: 'SEL', destination: 'HAN' },
  { label: '서울 → 발리', origin: 'SEL', destination: 'DPS' },
] as const;

const formatLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const dateAfter = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
};

export const SearchWidget: React.FC = () => {
  const [tripType, setTripType] = useState<FlightTripType>('roundtrip');
  const [origin, setOrigin] = useState('SEL');
  const [destination, setDestination] = useState('TYO');
  const [departureDate, setDepartureDate] = useState(() => dateAfter(7));
  const [returnDate, setReturnDate] = useState(() => dateAfter(11));
  const [adults, setAdults] = useState(1);
  const [error, setError] = useState('');
  const minimumDate = useMemo(() => dateAfter(1), []);

  const swapAirports = () => {
    setOrigin(destination);
    setDestination(origin);
    setError('');
  };

  const selectRoute = (route: (typeof POPULAR_ROUTES)[number]) => {
    setOrigin(route.origin);
    setDestination(route.destination);
    setError('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (origin === destination) {
      setError('출발지와 도착지는 서로 달라야 합니다.');
      return;
    }

    if (tripType === 'roundtrip' && returnDate <= departureDate) {
      setError('오는 날은 가는 날보다 뒤여야 합니다.');
      return;
    }

    setError('');
    const tripComUrl = buildTripComFlightUrl({
      tripType,
      origin,
      destination,
      departureDate,
      returnDate,
      adults,
    });
    window.open(tripComUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="search-widget-card glass-card" id="search-widget">
      <div className="flight-search-topline">
        <div>
          <span className="flight-search-kicker">TRIP.COM 항공권</span>
          <h2>어디로 떠날 계획이신가요?</h2>
        </div>
        <div className="trip-type-toggle" aria-label="여정 유형">
          <button
            type="button"
            className={tripType === 'roundtrip' ? 'active' : ''}
            onClick={() => setTripType('roundtrip')}
          >
            왕복
          </button>
          <button
            type="button"
            className={tripType === 'oneway' ? 'active' : ''}
            onClick={() => setTripType('oneway')}
          >
            편도
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={`flight-search-form flight-search-form-${tripType}`}>
        <div className="route-fields">
          <div className="search-field">
            <label htmlFor="flight-origin">
              <PlaneTakeoff size={14} /> 출발지
            </label>
            <select id="flight-origin" value={origin} onChange={(event) => setOrigin(event.target.value)}>
              {AIRPORTS.map((airport) => (
                <option key={airport.code} value={airport.code}>{airport.label} ({airport.code})</option>
              ))}
            </select>
          </div>

          <button type="button" className="swap-airports" onClick={swapAirports} aria-label="출발지와 도착지 바꾸기">
            <ArrowLeftRight size={18} />
          </button>

          <div className="search-field">
            <label htmlFor="flight-destination">
              <PlaneLanding size={14} /> 도착지
            </label>
            <select id="flight-destination" value={destination} onChange={(event) => setDestination(event.target.value)}>
              {AIRPORTS.map((airport) => (
                <option key={airport.code} value={airport.code}>{airport.label} ({airport.code})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="search-field">
          <label htmlFor="flight-departure">
            <CalendarDays size={14} /> 가는 날
          </label>
          <input
            id="flight-departure"
            type="date"
            min={minimumDate}
            value={departureDate}
            onChange={(event) => setDepartureDate(event.target.value)}
            required
          />
        </div>

        {tripType === 'roundtrip' && (
          <div className="search-field">
            <label htmlFor="flight-return">
              <CalendarDays size={14} /> 오는 날
            </label>
            <input
              id="flight-return"
              type="date"
              min={departureDate || minimumDate}
              value={returnDate}
              onChange={(event) => setReturnDate(event.target.value)}
              required
            />
          </div>
        )}

        <div className="search-field traveler-field">
          <label htmlFor="flight-adults">
            <Users size={14} /> 성인
          </label>
          <select id="flight-adults" value={adults} onChange={(event) => setAdults(Number(event.target.value))}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => (
              <option key={count} value={count}>{count}명</option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-search" id="btn-search-trigger">
          <Search size={17} />
          <span>항공권 검색</span>
          <ExternalLink size={15} />
        </button>
      </form>

      {error && <p className="flight-search-error" role="alert">{error}</p>}

      <div className="quick-tags-container">
        <span className="quick-tag-label">인기 노선:</span>
        {POPULAR_ROUTES.map((route) => (
          <button
            key={route.label}
            type="button"
            className={`quick-tag-btn ${origin === route.origin && destination === route.destination ? 'active' : ''}`}
            onClick={() => selectRoute(route)}
          >
            {route.label}
          </button>
        ))}
      </div>

      <p className="affiliate-notice">
        세시간전 제휴 트립닷컴 항공권 검색으로 이동합니다. 예약이 이루어지면 수수료를 제공받을 수 있습니다.
      </p>
    </div>
  );
};
