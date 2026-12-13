#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('src/data/i18n.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix PT c3v - it incorrectly shows R$ 79/mês but should be R$ 49/mês
content = content.replace(
    "c3: 'Cardápio QR',\n      c3v: 'R$ 79/mês',",
    "c3: 'Cardápio QR',\n      c3v: 'R$ 49/mês',"
)

with open('src/data/i18n.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')