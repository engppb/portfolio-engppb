#!/usr/bin/env python3
# -*- coding: utf-8 -*-

with open('dist/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the JSON-LD script
import re
match = re.search(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', content)
if match:
    print(match.group(1)[:3000])
else:
    print('Not found')