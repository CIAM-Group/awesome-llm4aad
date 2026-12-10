import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import matter from 'gray-matter'

const read = file => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')

describe('AAD collection naming', () => {
  it('uses one name across public entry points and the cover', () => {
    for (const file of [
      'index.html',
      'README.md',
      'src/components/SiteHeader.tsx',
      'src/components/SiteFooter.tsx',
      'docs/assets/collection-cover.svg',
      'docs/CONTRIBUTION_GUIDE.md',
      '.github/ISSUE_TEMPLATE/add-paper.yml',
      'scripts/annotate_aad_excel.py',
    ]) {
      expect(read(file), file).toContain('AAD Papers')
      expect(read(file), file).not.toContain('AHD Papers')
    }
  })

  it('keeps package and contribution names consistent with the repository', () => {
    const pkg = JSON.parse(read('package.json'))
    const lock = JSON.parse(read('package-lock.json'))
    expect(pkg.name).toBe('awesome-llm4aad')
    expect(lock.name).toBe(pkg.name)
    expect(lock.packages[''].name).toBe(pkg.name)
    expect(pkg.description).toContain('AAD Papers')
    expect(read('CONTRIBUTING.md')).toContain('Awesome LLM4AAD')
    expect(read('src/pages/TimelinePage.tsx')).toContain('Automatic algorithm design')
    expect(read('src/pages/TimelinePage.tsx')).not.toContain('Automatic heuristic design')
  })

  it('preserves official method names and stable paper IDs', () => {
    for (const [id, name] of [
      ['mcts-ahd', 'MCTS-AHD'],
      ['es-ahd', 'ES-AHD'],
      ['clade-ahd', 'Clade-AHD'],
      ['ahd-agent', 'AHD Agent'],
      ['redahd', 'RedAHD'],
      ['specahd', 'SpecAHD'],
      ['enhancing-cvrp', 'AILS-AHD'],
    ]) {
      const { data } = matter(read(`content/papers/${id}/index.md`))
      expect(data.id).toBe(id)
      expect(data.short_title).toBe(name)
    }
  })
})
