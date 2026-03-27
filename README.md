# DramaPlay - Your Entertainment Streaming Platform

Welcome to DramaPlay! This is a modern streaming website where people can watch movies, TV shows, dramas, and more.

**Created by:** Md. Nafis Fuad Abir (Toiral Development)  
**Location:** Dhaka, Bangladesh 🇧🇩  
**Status:** Production Ready | Open Source (MIT License)

Hi! I'm Nafis, a full-stack developer who loves creating beautiful, functional websites. I built DramaPlay to show how a professional streaming platform works.

---

---

## What is DramaPlay?

DramaPlay is a complete streaming website, just like Netflix or YouTube! It lets you:

- Watch movies, TV shows, dramas, and series
- Search for content easily
- Save your favorite shows to a watchlist
- Switch between light and dark themes
- Manage all your content from an admin dashboard
- Create a personalized viewing experience

Think of it as a working example of how professional streaming platforms work. You can use it as inspiration for your own projects or deploy it as a real platform.

### Main Features

1. **Browse & Watch** - Movies, TV shows, dramas all in one place
2. **Search Smartly** - Filter by genre, country, ratings, and more
3. **Personalized Watchlist** - Save shows you want to watch later
4. **Dark & Light Mode** - Choose what's comfortable for your eyes
5. **Admin Dashboard** - Upload and manage content easily
6. **User-Friendly** - Built for everyone, not just technical people
7. **Super Fast** - Loads quickly and works smoothly
8. **Works Everywhere** - Phone, tablet, computer - any device!

---

---

## About Me (The Creator)

Here's a quick snapshot of my experience:

2+ Years of Development Experience
30+ Projects Completed
30+ Happy Clients
98% Customer Satisfaction Rate

I specialize in building full-stack web applications that people actually enjoy using. I combine clean code with beautiful design!

---

---

## What Tools Are Used?

DramaPlay is built using modern web development tools. If you're new to web development, here's what each does:

React - Makes the website interactive and fast (the main tool)
TypeScript - Helps us write better, safer code
Vite - Makes the project run super fast during development
Tailwind CSS - Styles the website to look beautiful
Firebase - Stores all the data in the cloud (movies, users, etc.)
Framer Motion - Makes smooth animations and transitions

Don't worry if these names are unfamiliar - you don't need to understand them all to use DramaPlay!

---

---

## Getting Started (Setup Guide)

### What You Need First

Before you start, make sure you have these installed on your computer:

Node.js - Download from nodejs.org (includes npm)
Git - Download from git-scm.com
A text editor like VS Code - Download from code.visualstudio.com
A Firebase account - Free at firebase.google.com

### Step 1: Download the Project

Open your terminal/command prompt and type:

git clone https://github.com/abira1/dramaplay.git
cd dramaplay

This downloads the project to your computer.

### Step 2: Install Dependencies

Still in the terminal, type:

npm install

This installs all the tools the project needs. It might take a minute or two.

### Step 3: Set Up Firebase (The Database)

1. Go to firebase.google.com and create a new project
2. Copy your project settings (API keys, etc.)
3. Create a file called ".env.local" in your dramaplay folder
4. Paste this and fill in your Firebase info:

VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

You'll find all these values in your Firebase project settings.

### Step 4: Run the Project

Type this in your terminal:

npm run dev

A window should open at http://localhost:5173 and you'll see DramaPlay running!

Congratulations! You're all set! 🎉

---

---

## Ready to Launch? Build for Production

### Making Your Project Ready to Share

When you're done developing and want to put your website online, you need to "build" it first.

Type this command:

npm run build

This creates an optimized version of your website that's smaller and faster. You'll see a "dist" folder appear.

### Test It Before Going Live

Want to see how it will look online? Type:

npm run preview

This shows you the final version on your computer.

### Deploying Online (Putting It on the Internet)

There are several easy ways to put your site online:

Using Firebase (recommended): npm installed -g firebase-tools, then firebase deploy

Using Vercel: Connect to vercel.com and push to GitHub

Using Netlify: Connect to netlify.com and push to GitHub

See DEPLOYMENT_GUIDE.md for detailed instructions on each option!

---

---

## How Is the Project Organized?

Here's what's in the dramaplay folder and what each part does:

src/ - This is where all the code lives
  components/ - Reusable pieces of the UI (buttons, cards, etc.)
  pages/ - The main pages (Home, Movies, Admin, etc.)
  hooks/ - Special React functions we created
  services/ - Code that talks to Firebase
  types/ - Instructions for what data looks like
  data/ - Lists of movie genres, countries, etc.

dist/ - This is created when you run "npm run build" (don't edit this)

package.json - Lists all the tools we're using

tsconfig.json - Settings for TypeScript

vite.config.ts - Settings for how the project runs

README.md - This file!

That's it! Pretty simple structure, right?

---

---

## Useful Commands

Here are the commands you'll use most often:

npm run dev - Start the website on your computer (for development)

npm run build - Create a production-ready version

npm run preview - See how the production version looks

npm run lint - Check for any code problems

Run these commands in your terminal inside the dramaplay folder.

---

---

## Admin Dashboard (For Administrators)

There's a special admin area where you can manage everything:

Go to /admin in your browser

Use this to:

Upload new movies and TV shows
Add descriptions, ratings, and genres
Upload posters and banners
Add video links
Manage who gets admin access
Control ad placements
See how much storage you're using

Default admin email: admin@dramaplay.com

This is super useful if you want to run DramaPlay as a real platform!

---

---

## Environment Variables (Settings File)

An environment variable file stores your secret settings (like API keys).

Create a file called ".env.local" in your project folder (see instructions in "Getting Started" above)

IMPORTANT: Never share your .env.local file or upload it to GitHub. It contains secret information!

Already included a .env.example file to show you what goes in there.

---

---

## Putting Your Site Online (Deployment)

### The Easiest Way - Firebase Hosting (Recommended)

1. Build your project: npm run build
2. Install Firebase tools: npm install -g firebase-tools
3. Deploy: firebase deploy

Done! Your site is now live!

### Other Options

Vercel - Great if you already use GitHub. Just connect your repo.

Netlify - Super easy setup. Connect your GitHub repo and deploy!

Your Own Server - For more control, but needs more technical knowledge.

See DEPLOYMENT_GUIDE.md for detailed instructions on all these options!

---

---

## Want to Help? Contributing

Found a bug? Have a cool idea? Want to improve the code?

Here's how to help:

1. Fork the project on GitHub
2. Create a new branch for your changes
3. Make your improvements
4. Test it to make sure it works
5. Submit a pull request

That's it! We'll review your changes and merge them if they're good.

For detailed guidelines, see CONTRIBUTING.md

---

---

## Questions? Let's Chat!

If you have questions, run into problems, or just want to say hi:

Email: abirintheloop@gmail.com
WhatsApp: +880 130 408 2304
GitHub: https://github.com/abira1
My Website: https://toiral-development.web.app
Facebook: https://facebook.com/abira1
Instagram: https://instagram.com/abira1

I love hearing from people! Feel free to reach out anytime.

---

## About the License

This project is open source under the MIT License. This means:

You can use it for any purpose (even commercial!)
You can change it and make it your own
You can share it with others
You just need to give credit to the original author

See LICENSE file for full details.

---

## Helpful Resources

Learning React? Check out react.dev
Confused about TypeScript? Visit typescriptlang.org/docs
Want to learn Tailwind CSS? Go to tailwindcss.com/docs
Firebase documentation: firebase.google.com/docs
Vite guide: vitejs.dev/guide
Framer Motion: framer.com/motion

---

## What's Next?

Deployed successfully? Awesome!

Check out DEPLOYMENT_GUIDE.md for more advanced options
See PRODUCTION_CHECKLIST.md before going live
Read CONTRIBUTING.md if you want to improve it

---

## Built with Love

This project was created by Md. Nafis Fuad Abir with passion for building beautiful, functional web applications.

"I believe code and creativity should work together to create meaningful experiences."

Thanks for checking out DramaPlay! 

If you find it useful, consider giving it a star on GitHub ⭐

[Back to top](#dramaplay---your-entertainment-streaming-platform)
