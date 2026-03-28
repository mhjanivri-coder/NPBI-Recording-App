'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { HerdDashboard } from '@/components/HerdDashboard';

const herdOptions = ['Murrah Herd', 'Nili-Ravi Herd'];

export default function HomePage() {
  const [draftHerd, setDraftHerd] = useState('');
  const [selectedHerd, setSelectedHerd] = useState('');

  const subtitle = useMemo(() => {
    if (!selectedHerd) return 'Choose a herd first. After selection, the dashboard opens as shown in your reference layout.';
    return `${selectedHerd} selected · starts blank · breeding bulls get dedicated performance tabs in later patches`;
  }, [selectedHerd]);

  return (
    <main className="page-shell">
      <div className="container">
        <header className="card header-card">
          <div className="brand">
            <Image src="/icar-cirb-badge.svg" alt="ICAR-CIRB badge" width={72} height={72} />
            <div>
              <h1>NPBI Data Recording App</h1>
              <p>{subtitle}</p>
            </div>
          </div>
          <button className="primary-button" type="button">Add Animal</button>
        </header>

        {!selectedHerd && (
          <section className="card step-card">
            <h2>Step 1: Select Herd</h2>
            <p>Select the working herd first. Once confirmed, Step 2 opens the blank herd dashboard modeled on your screenshots.</p>
            <div className="step-grid">
              <div>
                <label className="field-label" htmlFor="herd-selector">Choose herd</label>
                <select
                  id="herd-selector"
                  className="select-input"
                  value={draftHerd}
                  onChange={(e) => setDraftHerd(e.target.value)}
                >
                  <option value="">Select herd</option>
                  {herdOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                className="primary-button"
                disabled={!draftHerd}
                onClick={() => setSelectedHerd(draftHerd)}
                style={{ opacity: draftHerd ? 1 : 0.55 }}
              >
                Continue
              </button>
            </div>
          </section>
        )}

        {selectedHerd && (
          <>
            <section className="card step-card" style={{ marginBottom: 18 }}>
              <h2>Step 2: Herd Dashboard</h2>
              <p>This is the blank working screen for {selectedHerd}, based on the attached reference. Data-entry forms and animal tabs will be added in later patches.</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="secondary-button" onClick={() => setSelectedHerd('')}>Change Herd</button>
                <button className="secondary-button" onClick={() => setDraftHerd(selectedHerd)}>Keep Current Herd</button>
              </div>
            </section>
            <HerdDashboard herd={selectedHerd} />
          </>
        )}
      </div>
    </main>
  );
}
