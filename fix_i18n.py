#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('src/data/i18n.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace PT hero role
content = content.replace("role: 'Desenvolvedor web freelance',", "role: 'Eng. Mecânica + Eng. Segurança do Trabalho · Dev Full-stack',")

# Replace EN hero role
content = content.replace("role: 'Freelance web developer',", "role: 'Mech. Eng. + Safety Eng. · Full-stack Dev',")

# Replace ES hero role
content = content.replace("role: 'Desarrollador web freelance',", "role: 'Ing. Mecánica + Ing. Seguridad Laboral · Dev Full-stack',")

with open('src/data/i18n.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')