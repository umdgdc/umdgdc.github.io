# GDC Website
The current iteration of this site is built with `@11ty/eleventy` via Node.js.

## Prerequisites
- Node.js
- npm
- Git

## Installation / Setup
```bash
git clone https://github.com/umdgdc/umdgdc.github.io.git
cd umdgdc.github.io
npm install
```

You will also need to setup a `.env` file with the itch.io API key:
1. Duplicate `env.example` and rename it to `.env`
2. Paste in the itch.io API key. If you're logged into the GDC admin accounts, you can find it under the itch.io account settings

## Build
There are GitHub Actions setup that automatically build and deploy the site when you push. To preview your changes locally, run:
```bash
npm run preview
```