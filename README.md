# Photographer Portfolio Template

A premium, minimal portfolio template for photographers. Built with pure HTML, CSS, and JavaScript—ready to deploy on Netlify.

## Design

- **Colors**: Gradient-based palette (#561C24, #6D2932, #C7B7A3, #E8D8C4)
- **Style**: Luxurious, calm, minimal
- **Typography**: Cormorant Garamond (display) + Outfit (body)

## Project Structure

```
ProtfolioTamplet/
├── index.html          # Main HTML
├── css/
│   └── styles.css      # All styling & variables
├── js/
│   ├── config.js       # Editable content (customize here)
│   └── main.js         # Animations & interactivity
├── images/             # Add your images here
│   ├── profile.jpg
│   └── gallery/
│       ├── 01.jpg
│       └── ...
├── netlify.toml        # Netlify config
└── README.md           # This file
```

## Customization

Edit **`js/config.js`** to change:

- Hero text (headline, name, tagline)
- About bio and profile image path
- Portfolio images and categories
- Services copy
- Contact email and social links
- Site meta (title, description)

For images, either:

1. Add files to an `images/` folder and reference them in config (e.g. `images/profile.jpg`)
2. Use external URLs (e.g. Unsplash, your CDN)

## Deploy on Netlify

1. Push this folder to a Git repo (GitHub, GitLab, Bitbucket)
2. In [Netlify](https://app.netlify.com), click **Add new site → Import an existing project**
3. Connect the repo and use these build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.` (root)
4. Deploy

Or use **Netlify Drop**: drag this folder to [app.netlify.com/drop](https://app.netlify.com/drop).

## Contact Form

The contact form has no backend by default. For production:

- Use [Netlify Forms](https://docs.netlify.com/forms/setup/): add `netlify` to the form tag:
  ```html
  <form class="contact-form" name="contact" method="POST" data-netlify="true">
  ```
- Or integrate a service like Formspree, Basin, etc.

## License

MIT — feel free to use for client projects and resale.
