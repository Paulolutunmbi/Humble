export const site = {
  url: "https://www.olutunmbipaul.xyz",
  name: "Paul Olutunmbi",
  fullName: "Olutunmbi Paul Oreoluwa",
  handle: "DevHumble3",
  email: "oluwatunmbipaul@gmail.com",
  cv: "https://drive.google.com/uc?export=download&id=1bKkIPn5I67pBqY2VFMMc45GmrBEwWYeg",
  certificates: "https://drive.google.com/drive/folders/1Awz-IThTlij76u3teSZiIAL_9j3jB_J_",
};

export const profiles = [
  { label: "GitHub", url: "https://github.com/Paulolutunmbi" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/paul-olutunmbi-ba61752b6/" },
  { label: "X", url: "https://x.com/DevHumbl3" },
  { label: "Instagram", url: "https://www.instagram.com/olutunmbipaul" },
];

export type PhotoData = {
  name: string;
  alt: string;
  caption: string;
  widths: number[];
  width: number;
  height: number;
  /** Vertical focus when the photo is framed at 4:5 on small screens. */
  focus?: string;
};

export const photos = {
  siwes: {
    name: "siwes",
    alt: "Paul Olutunmbi in a striped polo shirt, sitting in an office chair with earphones in",
    caption: "During my SIWES placement at Ibadan Digital Academy, 2026.",
    widths: [240, 480],
    width: 480,
    height: 853,
    focus: "59%",
  },
  wepay: {
    name: "wepay-team",
    alt: "The three members of the WePay team holding Interswitch gift bags in front of an Interswitch Discovery backdrop",
    caption: "The WePay team at the Interswitch Discovery Series Hackathon.",
    widths: [240, 480],
    width: 480,
    height: 640,
    focus: "100%",
  },
  acoms: {
    name: "acoms",
    alt: "Eleven people standing in a row in a wood-panelled hall at the ACOMS inauguration",
    caption: "At the ACOMS inauguration.",
    widths: [640, 1280],
    width: 1280,
    height: 720,
  },
} satisfies Record<string, PhotoData>;

export type Entry = {
  title: string;
  meta?: string;
  text: string;
  links?: { label: string; url: string }[];
  photo?: PhotoData;
};

/** Work done with other people, or outside application development. */
export const otherWork: Entry[] = [
  {
    title: "WePay",
    meta: "Hackathon project, team of three",
    text: "A platform concept for the Nigerian market that makes group collections and limited-run sales simpler and more transparent. We were first runner-up at the Interswitch Discovery Series Hackathon at LAUTECH, and the team was selected for an eight-week incubator programme.",
    links: [{ label: "Hackathon result", url: "https://lnkd.in/p/d-haqKUd" }],
    photo: photos.wepay,
  },
  {
    title: "EventNest",
    meta: "Backend contributor",
    text: "The event platform for the LAUTECH Computer Science dinner, with Paystack payments, QR-based event workflows and voting. I worked on the backend. The platform processed 813 transactions.",
    links: [{ label: "Live site", url: "https://dinner.eventsnest.xyz/" }],
  },
  {
    title: "TaskFlow",
    meta: "Containers and Kubernetes",
    text: "A task-management app I containerised, published to Docker Hub and deployed to a local Kubernetes cluster, with autoscaling configured for 2 to 5 replicas at a 50% CPU target. A Bash script handles deployment, and I checked that the Ansible playbook gives the same result on repeated runs.",
    links: [
      { label: "Code", url: "https://github.com/Paulolutunmbi/-TaskFlow-" },
      { label: "Docker Hub", url: "https://hub.docker.com/r/paulolutunmbi/taskflow" },
    ],
  },
];

export const labs: Entry[] = [
  {
    title: "Azure CI/CD deployment lab",
    text: "An Azure DevOps pipeline that installs a Node.js app, runs its Jest and Supertest tests, packages it and deploys it to Azure App Service on every push to main. Deployment signs in through Workload Identity Federation.",
    links: [{ label: "Code", url: "https://github.com/Paulolutunmbi/node-azure-devops-lab" }],
  },
  {
    title: "Kubernetes on Minikube",
    text: "Created a deployment, scaled it from 1 to 3 to 5 replicas, exposed it through a NodePort, watched pods get replaced and used rollout history. This is lab experience, not production Kubernetes.",
  },
];

export const leadership = [
  {
    role: "Assistant General Secretary",
    where: "Association of Computer Science Students (ACOMS), LAUTECH",
    when: "Oct 2026 to present",
  },
  { role: "Ambassador", where: "Cowrywise", when: "Active" },
  {
    role: "Treasurer",
    where: "CACYOF Fellowship, LAUTECH. Authorised signatory to the fellowship’s funds.",
    when: "",
  },
  { role: "Course Representative", where: "Computer Science, LAUTECH", when: "Past role" },
  {
    role: "Volunteer usher",
    where: "IEEE Technology & Engineering Conference, and KAMP 2025 Leadership Conference",
    when: "",
  },
];

export const training = [
  {
    title: "Foundation Certificate in DevOps",
    where: "Ibadan Digital Academy. Certificate ID IDA-FDN-DO-2026-0025.",
    when: "Oct 2026",
  },
  {
    title: "Software Planning, Design & Full-Stack Development",
    where: "Digital Skillup Africa incubator",
    when: "May to Nov 2025",
  },
  {
    title: "MERN / Full-Stack programme",
    where: "SQI. Certificate pending.",
    when: "Sep 2025 to Apr 2026",
  },
  { title: "Cloud Computing Fundamentals", where: "IBM SkillsBuild digital badge", when: "" },
];

export const skills = [
  {
    area: "Languages",
    items: "JavaScript, TypeScript (working knowledge), Python (beginner), Solidity, Bash",
  },
  { area: "Frontend", items: "React, Vite, React Router, HTML, CSS, Tailwind CSS, Bootstrap" },
  {
    area: "Backend",
    items:
      "Node.js, Express, REST APIs, Socket.IO, JWT and session authentication, Google OAuth 2.0, Gmail and Google Calendar APIs",
  },
  {
    area: "Data and services",
    items: "MongoDB, Firebase, Firestore, Cloudinary, Paystack, Resend, Groq and Gemini APIs",
  },
  {
    area: "Cloud and DevOps",
    items:
      "Docker, Kubernetes (Minikube), Terraform, Ansible, Linux, Nginx, DNS, SSH, Azure (VMs, VNet, Storage, NSGs, App Service, DevOps pipelines), AWS EC2 and VPC, Vercel, Render",
  },
  { area: "Web3", items: "Hardhat, ethers.js, OpenZeppelin, ERC-20, wallet integration, Sepolia" },
  { area: "Testing and tools", items: "Jest, Supertest, Git, GitHub, npm, VS Code" },
];
