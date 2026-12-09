export const CASE_PRESETS = [
  {
    id: 'case-304',
    code: 'CASE #304',
    title: 'Oakridge & 5th Ave Intersection',
    weather: 'Clear Night • Dry Asphalt',
    lightState: 'Vehicle A: Green Light | Vehicle B: Ran Red Light',
    v1Name: 'Blue Sedan (Vehicle 1)',
    v2Name: 'Amber SUV (Vehicle 2)',
    m1: 1400,
    v1: 18,
    m2: 1800,
    v2: 14,
    restitution: 0,
    summary:
      'At 21:14, a 1,400 kg Blue Sedan traveling East on Oakridge Ave at 18.0 m/s (64.8 km/h) entered a green-lit 4-way intersection. Simultaneously, an 1,800 kg Amber SUV traveling North on 5th Ave at 14.0 m/s (50.4 km/h) failed to brake at the red signal and struck the sedan broadside. Their bumpers interlocked on impact, sliding together northeast as a single combined mass.',
    timeline: [
      { t: 'T - 2.5 s', event: 'Blue Sedan approaches Oakridge intersection at steady 18.0 m/s East on green.' },
      { t: 'T - 1.2 s', event: 'Amber SUV enters 5th Ave crosswalk at 14.0 m/s North despite red signal.' },
      { t: 'T = 0.00 s', event: 'Impact occurs at intersection center; frames deform and lock together (inelastic).' },
      { t: 'T + 1.6 s', event: 'Combined wreckage slides at 11.14 m/s (45.0° NE) before friction brings it to rest.' },
    ],
  },
  {
    id: 'case-512',
    code: 'CASE #512',
    title: 'Harbor Blvd & Pine St Rain Crash',
    weather: 'Light Rain • Wet Pavement',
    lightState: 'Flashing Yellow Crosswalk Signal',
    v1Name: 'Compact Coupe (Vehicle 1)',
    v2Name: 'Delivery Van (Vehicle 2)',
    m1: 1200,
    v1: 20,
    m2: 2400,
    v2: 12,
    restitution: 0,
    summary:
      'During evening rain on Harbor Blvd, a 1,200 kg Compact Coupe heading East at 20.0 m/s (72.0 km/h) collided perpendicularly with a 2,400 kg Delivery Van heading North at 12.0 m/s (43.2 km/h). Because the heavy van carried greater northward momentum, the locked vehicles deflected steeply northward at 50.2° NE.',
    timeline: [
      { t: 'T - 2.0 s', event: 'Compact Coupe maintains 20.0 m/s East along wet Harbor Blvd.' },
      { t: 'T - 0.8 s', event: 'Delivery Van enters intersection at 12.0 m/s North; wet tires reduce braking.' },
      { t: 'T = 0.00 s', event: 'Broadside collision locks both vehicles into a single 3,600 kg system.' },
      { t: 'T + 2.1 s', event: 'Wreckage moves off at 10.43 m/s (50.2° NE) leaving hydroplane skid marks.' },
    ],
  },
  {
    id: 'case-789',
    code: 'CASE #789',
    title: 'Central Parkway Partial-Elastic Glance',
    weather: 'Afternoon Sun • Dry Concrete',
    lightState: 'Unprotected Left/Cross Yield',
    v1Name: 'Electric Hatchback (Vehicle 1)',
    v2Name: 'Pickup Truck (Vehicle 2)',
    m1: 1600,
    v1: 15,
    m2: 2200,
    v2: 16,
    restitution: 0.35,
    summary:
      'At Central Parkway, a 1,600 kg Electric Hatchback moving East at 15.0 m/s clipped a 2,200 kg Pickup Truck traveling North at 16.0 m/s. Rather than locking together, stiff side-impact beams caused a partial elastic rebound (e = 0.35), separating the two vehicles along distinct northeast trajectories while strictly conserving total system momentum.',
    timeline: [
      { t: 'T - 1.8 s', event: 'Electric Hatchback proceeds East at 15.0 m/s across Central Parkway.' },
      { t: 'T - 0.6 s', event: 'Pickup Truck enters from South at 16.0 m/s; neither driver clears the lane.' },
      { t: 'T = 0.00 s', event: 'Corner-to-side collision (e = 0.35) transfers impulse across both frames.' },
      { t: 'T + 1.4 s', event: 'Vehicles separate northeast; vector sum of final momenta equals initial total.' },
    ],
  },
];

export function generateRandomCase() {
  const m1 = 1100 + Math.floor(Math.random() * 7) * 100;
  const v1 = 12 + Math.floor(Math.random() * 11);
  const m2 = 1300 + Math.floor(Math.random() * 10) * 100;
  const v2 = 10 + Math.floor(Math.random() * 11);
  const streets = [
    'Maple & 9th Ave Intersection',
    'University Dr & Elm St Crossing',
    'Liberty Blvd & 14th St',
    'Riverfront Pkwy & Cedar Ave',
  ];
  const weatherOpts = ['Clear Dusk • Dry Asphalt', 'Overcast Morning • Damp Road', 'Clear Night • Streetlit Crossing'];
  const idNum = 100 + Math.floor(Math.random() * 899);
  const street = streets[Math.floor(Math.random() * streets.length)];
  const weather = weatherOpts[Math.floor(Math.random() * weatherOpts.length)];

  return {
    id: `case-${idNum}`,
    code: `CASE #${idNum}`,
    title: street,
    weather,
    lightState: 'Vehicle 1: Green | Vehicle 2: Failed to Yield',
    v1Name: 'Blue Sedan (Vehicle 1)',
    v2Name: 'Amber SUV (Vehicle 2)',
    m1,
    v1,
    m2,
    v2,
    restitution: 0,
    summary: `AI-generated reconstruction at ${street} (${weather}): A ${m1.toLocaleString()} kg sedan heading East at ${v1.toFixed(1)} m/s (${(v1 * 3.6).toFixed(1)} km/h) collided perpendicularly with a ${m2.toLocaleString()} kg SUV heading North at ${v2.toFixed(1)} m/s (${(v2 * 3.6).toFixed(1)} km/h). The two vehicles interlocked upon impact and slid together northeast.`,
    timeline: [
      { t: 'T - 2.2 s', event: `Vehicle 1 travels East at ${v1.toFixed(1)} m/s approaching ${street}.` },
      { t: 'T - 1.0 s', event: `Vehicle 2 enters from South at ${v2.toFixed(1)} m/s without stopping.` },
      { t: 'T = 0.00 s', event: `Perpendicular impact locks both vehicles into a ${(m1 + m2).toLocaleString()} kg combined mass.` },
      { t: 'T + 1.5 s', event: 'Debris & tire marks trace the resultant northeast momentum vector.' },
    ],
  };
}

export function computeCollisionPhysics({ m1, v1, m2, v2, restitution = 0 }) {
  // Initial velocities: Car 1 East (+x), Car 2 North (+y)
  const v1ix = v1;
  const v1iy = 0;
  const v2ix = 0;
  const v2iy = v2;

  // Initial momenta
  const p1ix = m1 * v1ix;
  const p1iy = m1 * v1iy;
  const p2ix = m2 * v2ix;
  const p2iy = m2 * v2iy;

  const totalPix = p1ix + p2ix;
  const totalPiy = p1iy + p2iy;
  const totalPiMag = Math.hypot(totalPix, totalPiy);
  const angleDeg = (Math.atan2(totalPiy, totalPix) * 180) / Math.PI;

  const keInitial = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;

  let v1fx, v1fy, v2fx, v2fy;
  if (restitution <= 0.001) {
    // Perfectly inelastic: vehicles lock together
    const vfx = totalPix / (m1 + m2);
    const vfy = totalPiy / (m1 + m2);
    v1fx = vfx;
    v1fy = vfy;
    v2fx = vfx;
    v2fy = vfy;
  } else {
    // 2D impulse along impact normal (1/sqrt(2), 1/sqrt(2))
    const invSqrt2 = 1 / Math.SQRT2;
    const nx = invSqrt2;
    const ny = invSqrt2;
    const relVx = v1ix - v2ix;
    const relVy = v1iy - v2iy;
    const vRelN = relVx * nx + relVy * ny;
    const j = (-(1 + restitution) * vRelN) / (1 / m1 + 1 / m2);

    v1fx = v1ix + (j / m1) * nx;
    v1fy = v1iy + (j / m1) * ny;
    v2fx = v2ix - (j / m2) * nx;
    v2fy = v2iy - (j / m2) * ny;
  }

  const p1fx = m1 * v1fx;
  const p1fy = m1 * v1fy;
  const p2fx = m2 * v2fx;
  const p2fy = m2 * v2fy;

  const totalPfx = p1fx + p2fx;
  const totalPfy = p1fy + p2fy;
  const totalPfMag = Math.hypot(totalPfx, totalPfy);

  const v1fMag = Math.hypot(v1fx, v1fy);
  const v2fMag = Math.hypot(v2fx, v2fy);
  const keFinal = 0.5 * m1 * v1fMag * v1fMag + 0.5 * m2 * v2fMag * v2fMag;
  const keLost = Math.max(0, keInitial - keFinal);
  const keLostPct = keInitial > 0 ? (keLost / keInitial) * 100 : 0;

  // Occupant Δv for Vehicle 1 (75 kg occupant)
  const occMass = 75;
  const dv1Mag = Math.hypot(v1fx - v1ix, v1fy - v1iy);
  const occDeltaP = occMass * dv1Mag;

  return {
    m1,
    m2,
    totalMass: m1 + m2,
    v1ix,
    v1iy,
    v2ix,
    v2iy,
    p1ix,
    p1iy,
    p2ix,
    p2iy,
    totalPix,
    totalPiy,
    totalPiMag,
    angleDeg,
    v1fx,
    v1fy,
    v2fx,
    v2fy,
    v1fMag,
    v2fMag,
    p1fx,
    p1fy,
    p2fx,
    p2fy,
    totalPfx,
    totalPfy,
    totalPfMag,
    keInitial,
    keFinal,
    keLost,
    keLostPct,
    occMass,
    dv1Mag,
    occDeltaP,
    restitution,
  };
}
