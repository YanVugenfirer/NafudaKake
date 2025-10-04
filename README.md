# Nafuda Kake Widget

A traditional Japanese "Nafuda Kake" (name plate display) widget that can be embedded in other websites, featuring a wooden background and martial arts grading system organization.

## Features

- **Traditional Design**: Wooden background with authentic Japanese aesthetic
- **Grading System**: Organized by Dan (upper) and Kyu (lower) groups
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Data-Driven**: Easy to update member information via JSON
- **Self-Contained**: No external dependencies required

## Files

- `index.html` - Main widget container
- `styles.css` - Traditional wooden styling and layout
- `script.js` - Data rendering and interactivity
- `data.json` - Member data and dojo title

## Usage

### Option 1: Direct Integration
Include the files in your website and reference them:

```html
<link rel="stylesheet" href="styles.css">
<div class="nafuda-widget">
    <!-- Widget content will be populated by JavaScript -->
</div>
<script src="script.js"></script>
```

### Option 2: Iframe Embedding
```html
<iframe src="index.html" width="800" height="600" frameborder="0"></iframe>
```

## Data Structure

The `data.json` file contains:

```json
{
  "title": "不動心館",
  "members": [
    {
      "name": "Member Name",
      "category": "dan" or "kyu",
      "rank": number
    }
  ]
}
```

## Customization

- **Title**: Change the `title` field in `data.json`
- **Members**: Add/remove members in the `members` array
- **Styling**: Modify `styles.css` for different colors or layouts
- **Layout**: Adjust grid settings in CSS for different arrangements

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Testing

To test the widget locally:

1. Start a local server: `python3 -m http.server 8000`
2. Open `http://localhost:8000` in your browser
3. The widget should display with the sample data

## Sample Data

The widget includes sample data with:
- 1 member at 5th Dan (Master level)
- Multiple members at 4th, 3rd, 2nd, and 1st Dan
- 2 members at 1st Kyu
- 1 member at 4th Kyu

Each rank group is visually distinct with different colors and styling.
