import texts from './texts.json'

export type PriceItem = { name: string; price: string; description?: string }

export type PriceCategory = { id: string; name: string; note?: string; items: PriceItem[] }

export const priceCategories: PriceCategory[] = texts.prices.groups

export const findPrice = (name: string) =>
    priceCategories.flatMap(({ items }) => items).find((item) => item.name === name)?.price
