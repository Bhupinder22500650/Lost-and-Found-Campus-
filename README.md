# Lost-and-Found-Campus-
**Project Name:** WelTec Campus Lost & Found
**Platform:** Mobile Application (React Native / Expo)

## 1. Product Overview
The WelTec Campus Lost & Found is a mobile application dedicated to helping students and staff securely and efficiently report, find, and return lost items on campus. By maintaining a closed and trusted community, this tool aims to remove the friction of scrolling through massive social media pages and replaces it with automated matching, in-app secure communication, and centralized campus feed.

## 2. Problem Statement
When students lose or find items on campus, there is often no central, trusted place to report it. Current solutions (like general campus forums or notice boards) require users to scroll endlessly. There is also a reluctance to share personal phone numbers to arrange item exchanges. 

## 3. Target Audience
- **Primary:** WelTec Students
- **Secondary:** WelTec Staff & Campus Security

## 4. Functional Requirements
Based on identified student gaps and surveys, the application must fulfill the following:

1. **Item Reporting (Lost & Found)**
   - Users can report a lost or found item.
   - Reports must include a photo, short description, category, last known location, and date.
2. **Automated Matching**
   - The system automatically compares "Lost" posts with "Found" posts.
   - If a category and status match, it flags this as a "Possible Match" to reduce manual searching.
3. **Smart Notifications (Alerts)**
   - Users receive automatic alerts in a dedicated Notification tab when a possible match for their item is posted by someone else.
4. **Centralized Campus Feed**
   - A unified scrolling feed displaying recently reported lost and found items.
   - Items visually indicate whether they are "LOST" or "FOUND".
5. **Secure Messaging**
   - Users can securely message the author of a post directly through the app to coordinate a drop-off or pick-up.
   - Personal contact information (like phone numbers) remains hidden.
6. **Automatic Post Expiration**
   - To keep the feed relevant and clean, posts automatically expire and are hidden from the feed after 30 days.
7. **Trusted Closed Community**
   - Registration and login strictly require a WelTec email address (e.g., must contain `@weltec.ac.nz`).

## 5. User Flow & Navigation
1. **Auth:** User signs up/logs in with a WelTec email.
2. **Feed Screen (Home):** User sees the most recent active posts.
3. **New Post Screen:** User selects "Lost" or "Found", fills in item details, uploads a photo, and submits.
4. **Detail Screen:** User taps an item on the feed to view full details and can initiate a chat.
5. **Alerts Screen:** User checks system-generated matches.
6. **Messages Screen:** User communicates with others.
7. **Profile/My Posts:** User can manage their own active and resolved posts.

## 6. Technical Stack
- **Frontend Framework:** React Native with Expo
- **Language:** TypeScript
- **Styling:** React Native Stylesheet (Vanilla CSS-in-JS properties)
- **Icons:** Lucide React Native
- **Storage/Database:** React Native AsyncStorage (Local persistence for MVP)

## 7. Data Models
**User**
- `id`: string
- `email`: string (Validated WelTec)
- `studentId`: string
- `displayName`: string

**Post**
- `id`: string
- `userId`: string
- `type`: 'LOST' | 'FOUND'
- `itemName`: string
- `category`: string
- `location`: string
- `description`: string
- `photoUrl`: string | null
- `status`: 'ACTIVE' | 'RESOLVED'
- `createdAt`: string (Timestamp)

**Message**
- `id`: string
- `postId`: string
- `senderId`: string / `receiverId`: string
- `text`: string
- `createdAt`: string

## 8. Success Metrics (KPIs)
- **Adoption Rate:** Number of student sign-ups within the first semester.
- **Resolution Rate:** Percentage of "Lost" items that are successfully marked as 'RESOLVED'.
- **Engagement:** Number of messages exchanged per active post.
# Lost-and-Found-Campus-
