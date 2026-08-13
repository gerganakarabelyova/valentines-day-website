# Valentine's Day Robot Check Website 💕

A fun, interactive Valentine's Day website with a twist on robot verification!

## How It Works 

1. **Robot Question**: User is asked "Are you a robot?"
   - Clicking "Yes" shows a playful alert
   - Clicking "No" proceeds to the image verification

2. **Image Verification**: Google reCAPTCHA-style interface
   - Shows a 3x3 grid of 9 images
   - User must click all images to add hearts
   - "Verify" button enables only when all 9 images are selected

3. **Valentine's Message**: Final celebration screen
   - Shows "Happy Valentine's Day! 💕"
   - Animated floating hearts

## Setup Instructions

### Adding Your Photos

1. Prepare 9 photos of the person you want to feature
2. Name them: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, ... `photo9.jpg`
3. Place all photos in the `images` folder
4. Supported formats: `.jpg`, `.jpeg`, `.png`

### File Structure
```
valentines-site/
├── index.html
├── styles.css
├── script.js
├── images/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   ├── photo3.jpg
│   ├── photo4.jpg
│   ├── photo5.jpg
│   ├── photo6.jpg
│   ├── photo7.jpg
│   ├── photo8.jpg
│   └── photo9.jpg
└── README.md
```

### Running the Website

1. Add your 9 photos to the `images` folder
2. Open `index.html` in your web browser
3. Enjoy the experience!

### Customization Tips

- **Change colors**: Edit the gradient colors in `styles.css` (search for `#667eea` and `#764ba2`)
- **Change the message**: Edit the text in `index.html` at the `valentineMessage` section
- **Add music**: Add an audio element to `index.html` that plays on the final screen

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Notes

- If images don't load, placeholder images will appear
- All images should ideally be square (1:1 ratio) for best appearance
- Mobile-responsive design included

Enjoy sharing this with your special someone! ❤️
