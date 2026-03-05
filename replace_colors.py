import os

replacements = {
    "#014075": "#285E2C", # previous blue
    "#01257D": "#1A3E1D", # previous darker blue
    "#023a68": "#1E4721", # previous blue hover
    "#00294a": "#143016", # previous blue active
    
    "#F0C808": "#FFE67C", # secondary yellow
    "#011936": "#285E2C", # onyx (deep navy)
    "#0A2545": "#1A3E1D", # slightly lighter navy
}

for root, dirs, files in os.walk("src"):
    for file in files:
        if file.endswith(".tsx") or file.endswith(".ts") or file.endswith(".css"):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()
            
            new_content = content
            # apply replacements
            for old, new in replacements.items():
                new_content = new_content.replace(old, new)
                new_content = new_content.replace(old.lower(), new)
                
            if content != new_content:
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Updated {filepath}")
