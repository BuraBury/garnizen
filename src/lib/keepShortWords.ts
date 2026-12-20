const oneLetterWord = /(?<=^|\s)(\p{L})\s/gu

export const keepShortWords = (text: string) => text.replace(oneLetterWord, '$1\u00a0')
