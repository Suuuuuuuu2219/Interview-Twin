import urllib.request
import urllib.parse
import json
import wave
import struct
import io
import os

# Create dummy WAV file (1 second of silence)
filename = "test_audio.wav"
with wave.open(filename, 'w') as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(16000)
    for _ in range(16000):
        f.writeframesraw(struct.pack('<h', 0))

# We will use requests if available
try:
    import requests
    with open(filename, "rb") as f:
        files = {"audio": (filename, f, "audio/wav")}
        data = {"role": "Software Engineer"}
        print("Sending POST /analyze to http://localhost:8001 ...")
        response = requests.post("http://localhost:8001/analyze", files=files, data=data)
        print("\n--- STATUS CODE ---")
        print(response.status_code)
        print("\n--- RESPONSE JSON ---")
        print(json.dumps(response.json(), indent=2))
except ImportError:
    print("Requests library not found, unable to perform multipart format easily. Please install requests.")
finally:
    if os.path.exists(filename):
        os.remove(filename)
