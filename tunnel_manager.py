import subprocess
import re
import time
import sys

def start_tunnel():
    print("Starting tunnel...")
    cmd = ["ssh", "-o", "StrictHostKeyChecking=no", "-R", "80:localhost:5000", "nokey@localhost.run"]
    process = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
    
    link_found = False
    for line in process.stdout:
        sys.stdout.write(line)
        sys.stdout.flush()
        match = re.search(r'https://[a-z0-9]+\.lhr\.life', line)
        if match:
            link = match.group(0)
            print(f"\nFOUND LINK: {link}")
            with open("current_link.txt", "w") as f:
                f.write(link)
            link_found = True
            # Keep running
        if "connection id" in line.lower():
            print("Connection established.")
            
    return process

if __name__ == "__main__":
    try:
        start_tunnel()
    except Exception as e:
        print(f"Error: {e}")
