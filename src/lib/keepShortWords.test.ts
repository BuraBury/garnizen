import { expect, it } from 'vitest'
import { keepShortWords } from './keepShortWords.ts'

it('keeps one-letter words on the same line as the word that follows', () => {
    expect(keepShortWords('Zabieg z tlenem i w domu')).toBe(
        'Zabieg z\u00a0tlenem i\u00a0w\u00a0domu',
    )
})
