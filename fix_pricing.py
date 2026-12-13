#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('src/components/sections/Pricing.astro', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the pitch comparison items
content = content.replace(
    '<li>걗{t.prices.c1} \n<small>{t.prices.c1v}</small></li>',
    '<li>Loja online <small>a partir de R$ 149/mês</small></li>'
)
content = content.replace(
    '<li>걗{t.prices.c2} \n<small>{t.prices.c2v}</small></li>',
    '<li>Sistema de reservas <small>R$ 79/mês</small></li>'
)
content = content.replace(
    '<li>걗{t.prices.c3} \n<small>{t.prices.c3v}</small></li>',
    '<li>Cardápio QR <small>R$ 49/mês</small></li>'
)

with open('src/components/sections/Pricing.astro', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')