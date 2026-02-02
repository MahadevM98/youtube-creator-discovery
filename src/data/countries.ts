export interface Region {
    name: string;
    code: string; // Special code starting with REGION_
    countries: string[]; // List of country codes
}

export const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'IN', name: 'India' },
    { code: 'JP', name: 'Japan' },
    { code: 'KR', name: 'South Korea' },
    { code: 'BR', name: 'Brazil' },
    { code: 'MX', name: 'Mexico' },
    { code: 'ES', name: 'Spain' },
    { code: 'IT', name: 'Italy' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'SG', name: 'Singapore' },
    { code: 'ID', name: 'Indonesia' },
    { code: 'PH', name: 'Philippines' },
    { code: 'VN', name: 'Vietnam' },
    { code: 'TH', name: 'Thailand' },
    { code: 'MY', name: 'Malaysia' },
    { code: 'PL', name: 'Poland' },
    { code: 'TR', name: 'Turkey' },
    { code: 'RU', name: 'Russia' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'EG', name: 'Egypt' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'AR', name: 'Argentina' },
    { code: 'CL', name: 'Chile' },
    { code: 'CO', name: 'Colombia' }
].sort((a, b) => a.name.localeCompare(b.name));

export const regions: Region[] = [
    { name: 'North America', code: 'REGION_NA', countries: ['US', 'CA', 'MX'] },
    { name: 'Europe', code: 'REGION_EU', countries: ['GB', 'DE', 'FR', 'ES', 'IT', 'NL', 'SE', 'CH', 'PL', 'TR', 'RU'] },
    { name: 'Asia Pacific', code: 'REGION_APAC', countries: ['IN', 'JP', 'KR', 'AU', 'SG', 'ID', 'PH', 'VN', 'TH', 'MY'] },
    { name: 'Latin America', code: 'REGION_LATAM', countries: ['BR', 'MX', 'AR', 'CL', 'CO'] },
    { name: 'Middle East & Africa', code: 'REGION_EMEA', countries: ['AE', 'SA', 'EG', 'ZA', 'NG'] }
];
