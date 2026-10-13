export type PostDto = {
  make: string;
  model: string;
  year: string;
  type: string;
  power_hp: string;
  torque_nm: string;
  weight_kg: string;
  seat_height: string;
};

export function parsePost(value: unknown): PostDto {
  if (typeof value !== 'object' || value === null) {
    throw new Error('contract_error');
  }

  const p = value as Record<string, unknown>;

  if (
    typeof p.make !== 'string' ||
    typeof p.model !== 'string' ||
    typeof p.year !== 'string'
  ) {
    throw new Error('contract_error');
  }

  return {
    make: p.make,
    model: p.model,
    year: p.year,
    type: String(p.type ?? ''),
    power_hp: String(p.power_hp ?? ''),
    torque_nm: String(p.torque_nm ?? ''),
    weight_kg: String(p.weight_kg ?? ''),
    seat_height: String(p.seat_height ?? ''),
  };
}