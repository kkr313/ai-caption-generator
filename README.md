# CaptionSong AI

An AI-powered application that generates captions and song suggestions for social media posts based on uploaded images or videos.

## Features

- **AI-Powered Caption Generation**: Get tailored captions for your images/videos based on content analysis
- **Song Suggestions**: Receive song recommendations that match the mood and content of your media
- **Platform-Specific Content**: Customize suggestions for different social media platforms (Instagram, TikTok, YouTube Shorts, etc.)
- **Multiple Language Support**: Generate captions in English, Hindi, Hinglish, and more
- **Tone Selection**: Choose from various tones (funny, emotional, romantic, motivational, trendy, etc.)
- **Social Media Integration**: Connect your accounts to post directly from the app
- **User Authentication**: Secure login with Google Authentication
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React.js with Tailwind CSS
- **Authentication**: Firebase Authentication with Google Sign-In
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Hosting**: Firebase Hosting

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository
   ```
   git clone https://github.com/yourusername/caption-song-ai.git
   cd caption-song-ai
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Create a Firebase project
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Set up Authentication with Google provider
   - Create Firestore database
   - Set up Storage

4. Create a `.env` file in the root directory with your Firebase configuration
   ```
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
   REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

5. Start the development server
   ```
   npm start
   ```

6. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser

### Building for Production

```
npm run build
```

## Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI
   ```
   npm install -g firebase-tools
   ```

2. Login to Firebase
   ```
   firebase login
   ```

3. Initialize Firebase project
   ```
   firebase init
   ```
   - Select Hosting
   - Select your Firebase project
   - Set public directory to `build`
   - Configure as a single-page app: `yes`

4. Deploy to Firebase
   ```
   firebase deploy
   ```

## Future Enhancements

- Integration with more social media platforms
- Advanced AI models for better content analysis
- Custom caption templates
- Trending hashtag suggestions
- Analytics dashboard for post performance
- Subscription plans for premium features

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Dropzone](https://react-dropzone.js.org/)



**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
