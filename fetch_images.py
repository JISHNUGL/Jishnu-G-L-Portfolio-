import requests
import re
urls = [
'https://monday.lessonly.com/certificate/51086916',
'https://monday.lessonly.com/certificate/51086917',
'https://monday.lessonly.com/certificate/51086914',
'https://monday.lessonly.com/certificate/51086913',
'https://monday.lessonly.com/certificate/51086918',
'https://monday.lessonly.com/certificate/51086919',
'https://monday.lessonly.com/certificate/51086920',
'https://academy.superagi.com/certificates/riv9bht3av'
]
for url in urls:
    try:
        r = requests.get(url, timeout=10)
        match = re.search(r'property="og:image" content="([^"]+)"', r.text)
        if match:
            print(url, ':', match.group(1))
        else:
            print(url, ':', 'Not found')
    except Exception as e:
        print(url, ':', e)
