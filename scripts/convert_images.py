
import os
from PIL import Image

def convert_to_webp(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                filepath = os.path.join(root, file)
                filename, ext = os.path.splitext(file)
                webp_path = os.path.join(root, filename + ".webp")
                
                try:
                    with Image.open(filepath) as img:
                        img.save(webp_path, "WEBP")
                        print(f"Converted: {file} -> {filename}.webp")
                except Exception as e:
                    print(f"Error converting {file}: {e}")

if __name__ == "__main__":
    convert_to_webp("images")
