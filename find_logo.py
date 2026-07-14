import re

with open('assets/index-CGogEODQ.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Try to find URL string containing wispp-logo
matches = re.findall(r'https?://[^\s\"\'\`]*wispp-logo[^\s\"\'\`]*', content, flags=re.IGNORECASE)
print(matches)

# Or find any string surrounding wispp-logo
matches_surrounding = re.findall(r'.{0,50}wispp-logo.{0,50}', content, flags=re.IGNORECASE)
print(matches_surrounding[:5])
