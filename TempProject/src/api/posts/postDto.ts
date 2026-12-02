export type PostDto = {
  make: string;
  model: string;
  year: string;
  type: string;
  displacement: string;
  engine: string;
  power: string;
  torque: string;
  total_weight: string;
  gearbox: string;
  fuel_capacity: string;
  front_brakes: string;
  rear_brakes: string;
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

  // Возвращаем ВСЕ данные, которые приходят, преобразуя их в строки
  return {
    make: p.make,
    model: p.model,
    year: p.year,
    type: String(p.type ?? ''),
    displacement: String(p.displacement ?? ''),
    engine: String(p.engine ?? ''),
    power: String(p.power ?? ''),
    torque: String(p.torque ?? ''),
    total_weight: String(p.total_weight ?? p.dry_weight ?? ''),
    gearbox: String(p.gearbox ?? ''),
    fuel_capacity: String(p.fuel_capacity ?? ''),
    front_brakes: String(p.front_brakes ?? ''),
    rear_brakes: String(p.rear_brakes ?? ''),
  };
}