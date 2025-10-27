export interface TurfBooking {
  id: string
  user_name: string
  user_email: string
  user_phone: string
  turf_id: string
  booking_date: string
  start_time: string
  end_time: string
  duration_hours: number
  price: number
  status: string
  created_at: string
  updated_at: string
}

export interface Tournament {
  id: string
  name: string
  description: string
  tournament_type: string
  start_date: string
  end_date: string
  location: string
  max_teams: number
  registration_fee: number
  prize_pool: string
  status: string
  image_url: string
  created_at: string
  updated_at: string
}

export interface TournamentMatch {
  id: string
  tournament_id: string
  match_date: string
  match_time: string
  team_a: string
  team_b: string
  score_a: number | null
  score_b: number | null
  status: string
  venue: string
  created_at: string
  updated_at: string
}

export interface ActivityUpdate {
  id: string
  title: string
  description: string
  category: string
  image_url: string
  created_at: string
  updated_at: string
}

export interface TurfAvailability {
  id: string
  turf_id: string
  date: string
  start_time: string
  end_time: string
  is_available: boolean
  price_per_hour: number
  created_at: string
  updated_at: string
}
