import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PERSONAL_DATA } from '../data/personalData';
import { PROJECT_CATEGORIES } from '../types';

const PUBLIC_DIR = join(__dirname, '../../public');
const allText = JSON.stringify(PERSONAL_DATA);

describe('data proyek', () => {
  const projects = PERSONAL_DATA.projects;

  it('id proyek unik', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('setiap kategori ada di filter', () => {
    for (const p of projects) expect(PROJECT_CATEGORIES).toContain(p.category);
  });

  it('setiap gambar proyek ada di public/', () => {
    for (const p of projects) {
      if (p.image) expect(existsSync(join(PUBLIC_DIR, p.image)), p.image).toBe(true);
    }
  });

  it('link proyek memakai https dan bukan localhost', () => {
    for (const p of projects) {
      for (const url of [p.links.demo, p.links.github]) {
        if (!url) continue;
        expect(url, p.id).toMatch(/^https:\/\//);
        expect(url, p.id).not.toMatch(/localhost|127\.0\.0\.1/);
      }
    }
  });

  it('link GitHub menunjuk repo, bukan profil', () => {
    for (const p of projects) {
      if (p.links.github) expect(p.links.github, p.id).toMatch(/^https:\/\/github\.com\/gahasapurba\/[\w.-]+$/);
    }
  });

  it('link demo bukan repo GitHub (label "Live demo" harus benar)', () => {
    for (const p of projects) {
      if (p.links.demo) expect(p.links.demo, p.id).not.toMatch(/github\.com/);
    }
  });

  it('proyek internal tidak punya link publik', () => {
    for (const p of projects.filter((x) => x.links.internal)) {
      expect(p.links.demo, p.id).toBeNull();
      expect(p.links.github, p.id).toBeNull();
    }
  });
});

describe('aturan isi (keputusan pemilik 28 Nov 2026)', () => {
  it('tanpa detail internal Bank Mandiri', () => {
    for (const term of ['CES', 'ENDBAL', 'CIF', 'MDT', 'Digital Tower', 'anti-titip', 'NIP', '500m']) {
      expect(allText, term).not.toContain(term);
    }
  });

  it('tanpa klaim yang tidak bisa diverifikasi', () => {
    for (const term of ['Verified', 'Zero Spoofing', 'zero audio lag', 'Hardware-level', 'SHA-256', 'proficiency']) {
      expect(allText, term).not.toContain(term);
    }
  });

  it('tanpa data pribadi yang tidak ditampilkan', () => {
    expect(allText).not.toMatch(/[removed]|[removed]@/);
  });

  it('nama resmi Culture Network Team', () => {
    expect(allText).not.toContain('Change Agent Network');
  });
});

describe('kontak', () => {
  it('nomor WhatsApp konsisten', () => {
    expect(PERSONAL_DATA.whatsapp).toBe(`+${PERSONAL_DATA.whatsappNumber}`);
    expect(PERSONAL_DATA.whatsappLink).toContain(`phone=${PERSONAL_DATA.whatsappNumber}`);
  });

  it('CV ada di public/', () => {
    expect(existsSync(join(PUBLIC_DIR, PERSONAL_DATA.resumeUrl))).toBe(true);
  });

  it("case studies are complete and only on featured projects", () => {
    const withCase = PERSONAL_DATA.projects.filter((p) => p.caseStudy);
    expect(withCase.map((p) => p.id).sort()).toEqual(["bapekkris-web", "cnt-it-apd-web", "gahasa-finance", "quick-drop"]);
    for (const p of withCase) {
      expect(p.featured, p.id).toBe(true);
      expect(p.caseStudy!.problem.length, p.id).toBeGreaterThan(40);
      expect(p.caseStudy!.approach.length, p.id).toBeGreaterThanOrEqual(2);
      expect(p.caseStudy!.outcome.length, p.id).toBeGreaterThanOrEqual(2);
    }
  });
});
