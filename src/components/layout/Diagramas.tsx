export function DiagramaDiametro({ diametro }: { diametro?: string }) {
  const valor = Number(diametro?.replace(',', '.'));
  const r = Number.isFinite(valor) ? Math.max(18, Math.min(46, 18 + valor / 4)) : 34;
  return <div className="diagram-box"><svg viewBox="0 0 220 130" role="img" aria-label="Peça circular com cota do diâmetro"><circle cx="110" cy="65" r={r} fill="none" stroke="currentColor" strokeWidth="2"/><path d={`M${110-r-12} 65H${110+r+12}M${110-r-12} 60v10m${2*r+24} -10v10`} stroke="currentColor" strokeWidth="1"/><path d="m${110-r-12} 65 6-3v6zm${2*r+24} 0-6-3v6z" fill="currentColor"/><text x="110" y="121" textAnchor="middle">Ø {Number.isFinite(valor) && valor > 0 ? diametro : 'D'} mm</text></svg></div>;
}

export function DiagramaEngrenagens({ relacao }: { relacao?: string }) {
  const numero = Number(relacao?.replace(',', '.'));
  const tempo = Number.isFinite(numero) && numero > 0 ? Math.max(1.2, Math.min(5, 5 / numero)) : 2;
  return <div className="diagram-box"><svg viewBox="0 0 250 126" role="img" aria-label="Par de engrenagens com sentido de rotação"><g className="gear-spin" style={{ transformOrigin: '78px 63px', animationDuration: `${tempo}s` }}><circle cx="78" cy="63" r="34" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4"/><circle cx="78" cy="63" r="7" fill="none" stroke="currentColor" strokeWidth="2"/></g><g className="gear-spin reverse" style={{ transformOrigin: '136px 63px', animationDuration: `${tempo * Math.max(1, numero || 1)}s` }}><circle cx="136" cy="63" r="24" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4"/><circle cx="136" cy="63" r="6" fill="none" stroke="currentColor" strokeWidth="2"/></g><text x="107" y="118" textAnchor="middle">i = {relacao || 'z₂ / z₁'}</text></svg></div>;
}

export function DiagramaPolias({ diametro1, diametro2 }: { diametro1?: string; diametro2?: string }) {
  const d1 = Number(diametro1?.replace(',', '.')); const d2 = Number(diametro2?.replace(',', '.'));
  const r1 = Number.isFinite(d1) && d1 > 0 ? Math.max(18, Math.min(34, 18 + d1 / 10)) : 25;
  const r2 = Number.isFinite(d2) && d2 > 0 ? Math.max(22, Math.min(45, 22 + d2 / 12)) : 33;
  return <div className="diagram-box"><svg viewBox="0 0 250 130" role="img" aria-label="Duas polias conectadas por correia"><path d={`M70 ${65-r1}H174Q${190+r2} ${65-r2} 190 65Q190 ${65+r2} 174 ${65+r2}H70Q${70-r1-16} ${65+r1} 70 ${65-r1}`} fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="70" cy="65" r={r1} fill="var(--surface)" stroke="currentColor" strokeWidth="2"/><circle cx="190" cy="65" r={r2} fill="var(--surface)" stroke="currentColor" strokeWidth="2"/><text x="70" y="120" textAnchor="middle">D1</text><text x="190" y="120" textAnchor="middle">D2</text></svg></div>;
}
