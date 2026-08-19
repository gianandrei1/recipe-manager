import re

content = open('tailwind.config.js', 'r', encoding='utf-8').read()
match = re.search(r'\"colors\":\s*\{([^}]+)\}', content)
if match:
    colors_block = match.group(1)
    lines = colors_block.split(',')
    css_vars = ':root {\n'
    dark_vars = '.dark {\n'
    new_colors = '\"colors\": {\n'
    
    for line in lines:
        if ':' in line:
            parts = line.split(':')
            name = parts[0].strip().replace('"', '').replace("'", "")
            val = parts[1].strip().replace('"', '').replace("'", "")
            
            # Map dark mode values
            dark_val = val
            if 'surface' in name or 'background' in name:
                if 'lowest' in name: dark_val = '#020617'
                elif 'low' in name: dark_val = '#0f172a'
                elif 'highest' in name: dark_val = '#334155'
                elif 'high' in name: dark_val = '#1e293b'
                else: dark_val = '#0f172a'
            elif 'on-' in name:
                if 'variant' in name: dark_val = '#94a3b8'
                else: dark_val = '#f8fafc'
            elif 'outline' in name:
                if 'variant' in name: dark_val = '#334155'
                else: dark_val = '#475569'
            elif 'primary' in name and not 'on-' in name:
                dark_val = '#f59e0b'
            
            css_vars += f'  --{name}: {val};\n'
            dark_vars += f'  --{name}: {dark_val};\n'
            new_colors += f'  "{name}": "var(--{name})",\n'
            
    css_vars += '}\n\n'
    dark_vars += '}\n\n'
    new_colors += '}'
    
    with open('theme_vars.css', 'w', encoding='utf-8') as f:
        f.write(css_vars + dark_vars)
        
    new_content = content.replace(match.group(0), new_colors)
    with open('tailwind.config.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
