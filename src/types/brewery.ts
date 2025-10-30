export interface Brewery {
  id: string;
  name: string;
  brewery_type: string;
  city: string;
  state: string;
  state_province?: string;
  postal_code: string;
  country: string;
  longitude?: number | null;
  latitude?: number | null;
  phone?: string | null;
  website_url?: string | null;
}
