'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Art } from './Art';
import { EXAMPLE_SELECTION } from '@/lib/data';
import { byId, encode, fmt, itemPrice, total, variantText } from '@/lib/selection';

export default function FamilyCard() {
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);
  const url = `${origin}/s/${encode(EXAMPLE_SELECTION)}`;

  return (
    <div className="family-card">
      <ul>
        {EXAMPLE_SELECTION.map(i => (
          <li key={i.id}>
            <Art p={byId(i.id)} c={i.c} className="thumb" />
            <div><b>{byId(i.id).type} {byId(i.id).name}</b><span>{variantText(i)}</span></div>
            <em>{fmt(itemPrice(i))}</em>
          </li>
        ))}
      </ul>
      <div className="family-qr">
        {origin ? <QRCodeSVG value={url} size={120} fgColor="#2a211c" /> : <div className="qr-ph" />}
        <small>Сканируйте камерой</small>
      </div>
      <div className="family-total"><span>Стоимость подборки</span><b>{fmt(total(EXAMPLE_SELECTION))}</b></div>
    </div>
  );
}
