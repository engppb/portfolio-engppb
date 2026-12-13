#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('src/data/i18n.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Update EN pricing comparison items
content = content.replace(
    "c1: 'Online store',\n      c1v: 'from $29/mo',",
    "c1: 'Online store',\n      c1v: 'from R$ 149/mo',"
)
content = content.replace(
    "c2: 'Booking system',\n      c2v: 'monthly fee',",
    "c2: 'Booking system',\n      c2v: 'R$ 79/mo',"
)
content = content.replace(
    "c3: 'QR menu',\n      c3v: '$15/mo',",
    "c3: 'QR menu',\n      c3v: 'R$ 49/mo',"
)

# Update ES pricing comparison items
content = content.replace(
    "c1: 'Tienda online',\n      c1v: 'desde $27.999/mes',",
    "c1: 'Tienda online',\n      c1v: 'desde R$ 149/mes',"
)
content = content.replace(
    "c2: 'Sistema de reservas',\n      c2v: 'abono mensual',",
    "c2: 'Sistema de reservas',\n      c2v: 'R$ 79/mes',"
)
content = content.replace(
    "c3: 'Carta QR',\n      c3v: '$13.582/mes',",
    "c3: 'Carta QR',\n      c3v: 'R$ 49/mes',"
)

# Update PT foot note
content = content.replace(
    "foot: 'Preços de referência em USD, dezembro 2026. Valores baseados em preços públicos de plataformas conhecidas.',",
    "foot: 'Preços de referência em BRL, dezembro 2026. Valores baseados em preços públicos de plataformas conhecidas.',"
)

# Update EN foot note
content = content.replace(
    "foot: 'Reference prices in USD, Dec 2026. Based on public pricing from known platforms.',",
    "foot: 'Reference prices in BRL, Dec 2026. Based on public pricing from known platforms.',"
)

# Update ES foot note
content = content.replace(
    "foot: 'Precios de referencia en USD, diciembre 2026. Basados en precios públicos de plataformas conocidas.',",
    "foot: 'Precios de referencia en BRL, diciembre 2026. Basados en precios públicos de plataformas conocidas.',"
)

with open('src/data/i18n.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')