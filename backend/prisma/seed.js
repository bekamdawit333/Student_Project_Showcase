import { prisma } from "../src/lib/prisma.js";
import { hashPassword } from "../src/lib/password.js";

const samplePassword = "Showcase@123";

const students = Array.from({ length: 15 }, (_, i) => ({
  fullName: `Sample Student ${i + 1}`,
  email: `student${i + 1}@example.com`,
  role: "STUDENT",
  department: [
    "Software Engineering",
    "Computer Science",
    "Information Systems",
  ][i % 3],
  yearOfStudy: (i % 4) + 1,
}));

const moderators = [
  {
    fullName: "Sample Moderator One",
    email: "moderator1@example.com",
    role: "MODERATOR",
    department: "Computer Science",
    yearOfStudy: 4,
  },
  {
    fullName: "Sample Moderator Two",
    email: "moderator2@example.com",
    role: "MODERATOR",
    department: "Software Engineering",
    yearOfStudy: 4,
  },
];

const projectTitles = [
  "Campus Lost and Found",
  "Student Attendance System",
  "Online Learning Platform",
  "University Library Manager",
  "Smart Parking System",
  "Student Budget Tracker",
  "E-Learning Mobile App",
  "Campus Event Management",
  "Digital Notice Board",
  "Medical Appointment System",
  "Online Examination Platform",
  "Student Marketplace",
  "Hostel Management System",
  "Agricultural Monitoring System",
  "AI Study Assistant",
  "Restaurant Ordering System",
  "Personal Portfolio Builder",
  "Inventory Management System",
  "University Transport Tracker",
  "Community Donation Platform",
];

function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

function getWeekStart(date = new Date()) {
  const monday = new Date(date);
  monday.setUTCHours(0, 0, 0, 0);
  const daysSinceMonday = (monday.getUTCDay() + 6) % 7;
  monday.setUTCDate(monday.getUTCDate() - daysSinceMonday);
  return monday;
}

async function main() {
  console.log("Creating sample users...");

  const passwordHash = await hashPassword(samplePassword);

  const users = [];

  for (const data of [...students, ...moderators]) {
    const user = await prisma.user.upsert({
      where: { email: data.email },
      update: {
        ...data,
        passwordHash,
        isActive: true,
      },
      create: {
        ...data,
        passwordHash,
      },
    });

    users.push(user);
  }

  const studentUsers = users.filter((user) => user.role === "STUDENT");
  const moderator = users.find((user) => user.role === "MODERATOR");

  console.log("Creating 20 sample projects...");

  const projects = [];

  for (let i = 0; i < projectTitles.length; i++) {
    const author = studentUsers[i % studentUsers.length];
    const title = projectTitles[i];

    const projectData = {
      title,
      summary: `${title} is a student-developed project designed to solve a practical problem.`,
      description: `This project demonstrates how technology can be used to improve everyday processes. It includes a practical solution, a user-focused design, and opportunities for future development.`,
      courseOrClub: "Student Project Showcase",
      links: [],
      status: "PUBLISHED",
      publishedAt: daysAgo(i % 7),
    };

    const existing = await prisma.project.findFirst({
      where: {
        authorId: author.id,
        title,
      },
    });

    const project = existing
      ? await prisma.project.update({
          where: { id: existing.id },
          data: projectData,
        })
      : await prisma.project.create({
          data: {
            ...projectData,
            authorId: author.id,
          },
        });

    projects.push(project);
  }

  console.log("Creating sample likes...");

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    for (let j = 0; j < 3; j++) {
      const student = studentUsers[(i + j + 1) % studentUsers.length];

      if (student.id === project.authorId) continue;

      await prisma.like.upsert({
        where: {
          projectId_userId: {
            projectId: project.id,
            userId: student.id,
          },
        },
        update: {},
        create: {
          projectId: project.id,
          userId: student.id,
          createdAt: daysAgo((i + j) % 7),
        },
      });
    }
  }

  console.log("Creating sample comments...");

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    for (let j = 0; j < 2; j++) {
      const student = studentUsers[(i + j + 2) % studentUsers.length];

      if (student.id === project.authorId) continue;

      const body = [
        "Interesting project! I like the practical idea.",
        "This could be very useful for students.",
      ][j];

      const existing = await prisma.comment.findFirst({
        where: {
          projectId: project.id,
          authorId: student.id,
          body,
        },
      });

      if (!existing) {
        await prisma.comment.create({
          data: {
            projectId: project.id,
            authorId: student.id,
            body,
            createdAt: daysAgo((i + j) % 7),
          },
        });
      }
    }
  }

  console.log("Creating this week's featured project...");

  const weekStart = getWeekStart();
  const previousWeek = new Date(weekStart);
  previousWeek.setUTCDate(previousWeek.getUTCDate() - 7);

  const previousFeature = await prisma.featuredProject.findUnique({
    where: { weekStart: previousWeek },
  });

  const featuredProject =
    projects.find((p) => p.id !== previousFeature?.projectId) ?? projects[0];

  await prisma.featuredProject.upsert({
    where: { weekStart },
    update: {
      projectId: featuredProject.id,
      chosenById: moderator.id,
      endedAt: null,
    },
    create: {
      weekStart,
      projectId: featuredProject.id,
      chosenById: moderator.id,
    },
  });

  console.log("Sample data created successfully!");
  console.log("Users:", users.length);
  console.log("Students:", studentUsers.length);
  console.log("Moderators:", moderators.length);
  console.log("Projects:", projects.length);
  console.log("Test password:", samplePassword);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
