export type FlightTripType = 'roundtrip' | 'oneway';

export interface FlightSearchInput {
  tripType: FlightTripType;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  adults: number;
}

// 세시간전 중앙 원본의 coupon-tripcom-mega 링크가 실제 트립닷컴으로 넘긴 제휴 식별값.
// 원본: https://3ha.in/r/684441 (확인일 2026-09-11)
const TRIPCOM_AFFILIATE = {
  allianceId: '4869586',
  sid: '79540042',
  tripSub1: '136206_684441',
} as const;

export const buildTripComFlightUrl = (input: FlightSearchInput) => {
  const params = new URLSearchParams({
    dcity: input.origin,
    acity: input.destination,
    ddate: input.departureDate,
    triptype: input.tripType === 'roundtrip' ? 'rt' : 'ow',
    class: 'y',
    quantity: String(input.adults),
    searchboxarg: 't',
    curr: 'KRW',
    locale: 'ko-KR',
    Allianceid: TRIPCOM_AFFILIATE.allianceId,
    SID: TRIPCOM_AFFILIATE.sid,
    trip_sub1: TRIPCOM_AFFILIATE.tripSub1,
  });

  if (input.tripType === 'roundtrip') {
    params.set('rdate', input.returnDate);
  }

  return `https://kr.trip.com/flights/showfarefirst?${params.toString()}`;
};
