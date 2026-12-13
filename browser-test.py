from playwright.sync_api import sync_playwright
import subprocess, os, time
server=subprocess.Popen(['node','scripts/serve.mjs'],env={**os.environ,'PORT':'18764'})
try:
 time.sleep(1)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
  for width in [1586,1440,1024,768,390]:
   page=b.new_page(viewport={'width':width,'height':992},reduced_motion='reduce'); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   for route in ['/','/about-odelia/','/studio-life-pedagogy/','/piano-lessons/','/house-rules/','/contact/']:
    page.goto('http://127.0.0.1:18764'+route);page.locator('h1').wait_for();assert page.locator('h1').count()==1;assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
    print('PASS browser',width,route)
   page.close()
  b.close()
finally:server.terminate()
