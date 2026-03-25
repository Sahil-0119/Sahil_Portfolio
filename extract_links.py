import re

try:
    with open('Sahil_Beniwal (1).pdf', 'rb') as f:
        content = f.read()
    
    # Try to find URLs in the raw binary data (works for some uncompressed PDFs or clear text streams)
    urls = re.findall(rb'https?://[^\s\"\'<>]+', content)
    for url in urls:
        print(url.decode('utf-8', errors='ignore'))
except Exception as e:
    print(f"Error: {e}")
