import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content
    
    # Text replacements
    content = re.sub(r'Giftly', 'Wisppip', content, flags=re.IGNORECASE)
    content = re.sub(r'The Wispp', 'Wisppip', content, flags=re.IGNORECASE)
    content = re.sub(r'@GiftlyCards', '@wisppip', content, flags=re.IGNORECASE)
    content = re.sub(r'thewispp\.store', 'wisppip.com', content, flags=re.IGNORECASE)
    
    # Twitter link replacements
    # If there are links like x.com/something, replace with x.com/wisppip
    content = re.sub(r'x\.com/[a-zA-Z0-9_]+', 'x.com/wisppip', content, flags=re.IGNORECASE)
    content = re.sub(r'twitter\.com/[a-zA-Z0-9_]+', 'twitter.com/wisppip', content, flags=re.IGNORECASE)
    
    # robinhood chain -> pump.fun
    content = re.sub(r'robinhood chain', 'pump.fun', content, flags=re.IGNORECASE)
    
    # pumpfun fallback
    content = re.sub(r'pumpfun', 'pump.fun', content, flags=re.IGNORECASE)

    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated: {filepath}")

def main():
    for root, dirs, files in os.walk('.'):
        for file in files:
            if file.endswith(('.html', '.js', '.css', '.json', '.webmanifest')):
                process_file(os.path.join(root, file))

if __name__ == "__main__":
    main()
