export type Project = {
  slug: string;
  name: string;
  summary: string;
  /** Why I built it. */
  why?: string;
  built: { title: string; text: string }[];
  flow?: { label: string; steps: string[] };
  stack: { area: string; items: string }[];
  limits?: string[];
  closing?: string;
  status: string;
  image: string;
  imageAlt: string;
  /** In-app screenshots still to be captured. Shown as labelled placeholders. */
  pendingShots?: string[];
  liveUrl: string;
  codeUrl: string;
};

export const leadProjects: Project[] = [
  {
    slug: "nomi",
    name: "NOMI",
    summary:
      "An assistant for Gmail and Google Calendar. You say what you want in plain language, and nothing is sent, changed or deleted until you approve it.",
    why: "I wanted to send emails without typing everything myself, or copying and pasting from AI tools.",
    built: [
      {
        title: "The user has the last word",
        text: "Reading and searching happen straight away. Sending, editing and deleting come back as a proposal that you allow, edit or deny. The AI only proposes; the backend validates the action and carries it out.",
      },
      {
        title: "Mail and calendar in one conversation",
        text: "NOMI can search, read, draft, reply to and send email, mark it as read and handle attachments. On the calendar it checks availability and creates, changes and deletes events, with Google Meet links where supported.",
      },
      {
        title: "Signing in is separate from access",
        text: "Firebase handles the NOMI account. Connecting Gmail and Calendar is a second, separate step. Credentials stay on the server, and Google tokens are encrypted at rest.",
      },
      {
        title: "Tested behaviour",
        text: "Automated tests, written with Jest and Supertest, cover the backend. The app also records when someone accepts the Privacy Policy and Terms of Service.",
      },
    ],
    flow: {
      label: "What happens to a request",
      steps: [
        "Message",
        "AI works out the intent",
        "Proposed action",
        "Validation",
        "Your approval",
        "Backend executes",
      ],
    },
    stack: [
      { area: "Frontend", items: "React 19, Vite, React Router, Tailwind CSS, Firebase Auth" },
      { area: "Backend", items: "Node.js, Express 5, MongoDB, Mongoose, Firebase Admin" },
      { area: "AI", items: "Groq, behind a configurable provider" },
      { area: "Services", items: "Gmail API, Google Calendar API, Google OAuth 2.0, Cloudinary" },
      { area: "Hosting", items: "Vercel and Render" },
    ],
    limits: [
      "This is an MVP.",
      "It works with Gmail and Google Calendar only, and you have to connect a Google account before it can act.",
    ],
    status: "MVP, live",
    image: "nomi",
    imageAlt:
      "NOMI home page, headed “Your intelligent workspace for email and calendar”, with Gmail assistance, email search and drafting listed below.",
    pendingShots: ["An email waiting for approval, with Allow, Edit and Deny"],
    liveUrl: "https://nomi.olutunmbipaul.xyz",
    codeUrl: "https://github.com/Paulolutunmbi/NOMi",
  },
  {
    slug: "crypto-vault",
    name: "Crypto-Vault",
    summary:
      "A time-lock for ERC-20 tokens. Lock them now, and the contract refuses to release them until the date you chose. The live app is called Veridian Vault.",
    why: "I built it to test my understanding of Web3.",
    built: [
      {
        title: "The contract enforces the lock",
        text: "TokenLocker stores each lock by owner and ID. Only the owner can withdraw, and only after the unlock time. It uses OpenZeppelin’s SafeERC20 and reentrancy protection, and charges a 0.0001 ETH protocol fee per lock.",
      },
      {
        title: "Your wallet is your identity",
        text: "There are no accounts and no backend database. You connect a wallet, and the app reads your locks from the chain.",
      },
      {
        title: "The whole life of a lock",
        text: "The interface follows a lock from active to ready to completed, using chain time. It shows transaction status and unlock notifications, detects compatible Sepolia tokens, includes a demo faucet and can be installed as an app.",
      },
    ],
    flow: {
      label: "From lock to withdrawal",
      steps: [
        "Connect wallet",
        "Choose token",
        "Set amount and date",
        "Approve",
        "Tokens locked",
        "Withdraw after unlock",
      ],
    },
    stack: [
      { area: "Contracts", items: "Solidity 0.8.28, OpenZeppelin 5.6.1, Hardhat, Mocha" },
      { area: "Frontend", items: "React 19, TypeScript, Vite, Tailwind CSS, ethers.js" },
      { area: "Network", items: "Ethereum Sepolia testnet" },
    ],
    limits: [
      "This is an educational testnet project. It has not been independently audited and should not hold real funds.",
      "The demo tokens, HumbleToken (HMT) and MockToken (MTK), have no real value.",
      "It works with browser wallets and in-wallet browsers. WalletConnect is not included.",
    ],
    status: "Complete, on testnet",
    image: "cryptovault",
    imageAlt:
      "Veridian Vault dashboard before a wallet is connected, showing empty totals for locked tokens, active locks and completed locks.",
    pendingShots: ["An active lock counting down to its unlock date"],
    liveUrl: "https://veridian-vault.vercel.app",
    codeUrl: "https://github.com/Paulolutunmbi/Crypto-Vault",
  },
  {
    slug: "glimpse",
    name: "Glimpse",
    summary:
      "A social platform with posts, reels, follows and real-time messaging, released to more than 50 users.",
    why: "I wanted to learn how to build a full-stack project with real users and chat.",
    built: [
      {
        title: "A complete social product",
        text: "People can post, repost, like and comment, share reels, follow each other and find new accounts. Profiles have avatars, verification, and settings for privacy.",
      },
      {
        title: "Chat and live updates",
        text: "Messaging runs in real time. Socket.IO also pushes new posts, likes and deletions into the feed without a refresh.",
      },
      {
        title: "Structure behind the interface",
        text: "The React client talks to an Express API through one service layer, with token authentication, protected routes and shared user state. Media is stored on Cloudinary.",
      },
    ],
    flow: {
      label: "How it fits together",
      steps: ["React client", "Express API", "MongoDB", "Socket.IO", "Everyone’s feed"],
    },
    stack: [
      { area: "Frontend", items: "React 19, Vite, React Router, Tailwind CSS, Axios" },
      { area: "Backend", items: "Node.js, Express, MongoDB, Socket.IO, Cloudinary" },
      { area: "Hosting", items: "Vercel and Render" },
    ],
    closing:
      "Glimpse is where I put the full-stack foundation together: identity, data and real-time updates.",
    status: "Complete",
    image: "glimpse",
    imageAlt:
      "Glimpse login page, with a form on the left and a photo of friends laughing around a table on the right.",
    pendingShots: ["The main feed", "A conversation in chat"],
    liveUrl: "https://glimpse-theta-swart.vercel.app",
    codeUrl: "https://github.com/Paulolutunmbi/Glimpse",
  },
];

export const smallerProjects: Project[] = [
  {
    slug: "aminat-studio",
    name: "Aminat Studio",
    summary:
      "An artist’s portfolio and gallery, with a private studio behind it for managing the work.",
    built: [
      {
        title: "Public gallery, private studio",
        text: "Visitors can filter and search the gallery and open each artwork. Behind a login, the admin can add, edit and reorder artworks by dragging, choose up to three featured pieces and update studio settings. Sessions use HTTP-only cookies, so no tokens sit in localStorage.",
      },
    ],
    stack: [
      { area: "Stack", items: "React 19, TypeScript, Node.js, Express, MongoDB, Cloudinary" },
    ],
    status: "Personal project",
    image: "aminatstudio",
    imageAlt:
      "Aminat Studio home page, reading “Art shaped by nature, imagination, and the joy of creating”, beside two paintings.",
    liveUrl: "https://aminatstudio.vercel.app",
    codeUrl: "https://github.com/Paulolutunmbi/Aminat-Studio",
  },
  {
    slug: "velocity-garage",
    name: "Velocity Garage",
    summary: "A car marketplace where you can search, filter, compare and save vehicles.",
    built: [
      {
        title: "From static pages to a product",
        text: "It has search and filters, side-by-side comparison, favourites, a wishlist, user profiles and an admin dashboard, all in plain JavaScript.",
      },
    ],
    stack: [
      {
        area: "Stack",
        items:
          "JavaScript, HTML, Tailwind CSS, Firebase Authentication, Firestore, Firebase Storage",
      },
    ],
    status: "Personal project",
    image: "velocitygarage",
    imageAlt:
      "Velocity Garage home page, with a yellow sports car behind the words “Engineered for the elite”.",
    liveUrl: "https://velocity-garage-murex.vercel.app/",
    codeUrl: "https://github.com/Paulolutunmbi/velocity-garage",
  },
  {
    slug: "bookdiverse",
    name: "BookDiverse",
    summary:
      "Where my frontend journey started: a multi-page concept for buying and selling books.",
    built: [
      {
        title: "A student demo",
        text: "It covers browsing, book and bookstore pages, cart, checkout, profiles and a vendor dashboard. It is frontend only, with no backend, real payments or accounts.",
      },
    ],
    stack: [{ area: "Stack", items: "HTML, CSS, Bootstrap 5" }],
    status: "Learning project",
    image: "bookdiverse",
    imageAlt:
      "BookDiverse home page, reading “A Book Lover’s Paradise” over a photo of a woman choosing a book.",
    liveUrl: "https://project-bookdiverse-sqi.vercel.app/",
    codeUrl: "https://github.com/Paulolutunmbi/project_bookdiverse-SQI",
  },
];
