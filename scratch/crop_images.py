from PIL import Image
import os

def crop_collage(image_path, output_dir):
    img = Image.open(image_path)
    width, height = img.size
    
    # Estimate coordinates based on 682x1024 and visual structure
    # Top Row: 0 to ~330
    # Mid Row: ~330 to ~670
    # Bottom Row: ~670 to 1024
    
    # Left/Right split at ~341
    
    crops = [
        # (left, top, right, bottom)
        (0, 0, 340, 328),     # Top Left
        (342, 0, 682, 328),   # Top Right
        (0, 330, 682, 668),   # Middle (Wide)
        (0, 670, 340, 1024),  # Bottom Left
        (342, 670, 682, 1024) # Bottom Right
    ]
    
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    for i, box in enumerate(crops):
        cropped = img.crop(box)
        cropped.save(os.path.join(output_dir, f'illust_{i+1}.png'))
        print(f'Saved illust_{i+1}.png')

if __name__ == "__main__":
    image_path = r'C:\Users\neuez\.gemini\antigravity\brain\f3ebea84-0ae3-4742-bd89-47522b4aae4c\media__1777214100745.jpg'
    output_dir = r'c:\coding\github-repository\half_bottle_antigravity\recipe_4\pictures'
    crop_collage(image_path, output_dir)
