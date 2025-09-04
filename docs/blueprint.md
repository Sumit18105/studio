# **App Name**: WellTrackU

## Core Features:

- User Authentication: Secure sign-up, login, and logout functionality using Firebase Authentication, routing users to appropriate screens.
- AI Chatbot Interface: AI-driven conversational tool providing mental wellness support and guidance, utilizing a Firebase Cloud Function and LLM.
- Initial Conversation Session: Start a conversation between the user and the Chatbot in Firestore
- Distress Detection & Routing: The chatbot intelligently identifies indicators of severe distress in user inputs. When distress is detected, the bot presents a 'Get Professional Help' button to route the user to appointment booking.
- Confidential Appointment Booking: Allows students to anonymously book appointments with counselors using their Firebase User ID for confidentiality.
- Secure Booking Confirmation: Uses Firebase Security Rules and Cloud Functions to ensure secure and valid booking, providing a clear confirmation to the user.
- Appointment Cancellation: Enables users to cancel appointments, triggering a Firebase Cloud Function to securely update the availability and appointment records.

## Style Guidelines:

- Primary color: Calm Blue (#5DADE2) to evoke trust and serenity.
- Background color: Light Blue-Gray (#F0F4F7) for a clean and soothing backdrop.
- Accent color: Soft Green (#A3E4D7) to highlight interactive elements.
- Body and headline font: 'PT Sans', a humanist sans-serif, to combine a modern and approachable feel.
- Use minimalist, line-based icons to represent different features and actions within the app, enhancing the clean and calming aesthetic.
- Employ a card-based layout with ample white space to organize information clearly and avoid overwhelming the user.
- Use subtle transitions and animations to enhance the user experience without being distracting, such as gentle fades and slide-in effects.