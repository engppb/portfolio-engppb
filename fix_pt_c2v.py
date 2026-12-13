#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('src/data/i18n.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix PT c2v
content = content.replace(
    "c2: 'Sistema de reservas',\n      c2v: 'mensalidade',",
    "c2: 'Sistema de reservas',\n      c2v: 'R$ 79/mês',"
)

with open('src/data/i18n.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')