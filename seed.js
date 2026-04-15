const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Quiz = require('./models/Quiz');
const Question = require('./models/Question');
const Result = require('./models/Result');

dotenv.config();

const seedData = async () => {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const normalEmail = 'student@example.com';

  console.log('Seeding database...');

  await Result.deleteMany();
  await Question.deleteMany();
  await Quiz.deleteMany();
  await User.deleteMany({ email: { $in: [adminEmail, normalEmail] } });

  const adminHashed = await bcrypt.hash(adminPassword, 10);
  const studentHashed = await bcrypt.hash('student123', 10);

  const admin = await User.create({
    name: 'Admin User',
    email: adminEmail,
    password: adminHashed,
    role: 'admin',
  });

  const student = await User.create({
    name: 'Student User',
    email: normalEmail,
    password: studentHashed,
    role: 'user',
  });

  const sampleQuiz1 = await Quiz.create({
    title: 'General Knowledge Quiz',
    description: 'A quick quiz to test your general knowledge.',
    timeLimit: 5,
  });

  const sampleQuiz2 = await Quiz.create({
    title: 'Science Quiz',
    description: 'Basic science questions for quick practice.',
    timeLimit: 6,
  });

  const questionsQuiz1 = [
    {
      quiz: sampleQuiz1._id,
      text: 'Which planet is known as the Red Planet?',
      options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
      correctAnswer: 'Mars',
    },
    {
      quiz: sampleQuiz1._id,
      text: 'What is the largest ocean on Earth?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
      correctAnswer: 'Pacific Ocean',
    },
    {
      quiz: sampleQuiz1._id,
      text: 'What is the capital city of Japan?',
      options: ['Tokyo', 'Seoul', 'Beijing', 'Bangkok'],
      correctAnswer: 'Tokyo',
    },
  ];

  const questionsQuiz2 = [
    {
      quiz: sampleQuiz2._id,
      text: 'What is the chemical symbol for water?',
      options: ['H2O', 'O2', 'CO2', 'NaCl'],
      correctAnswer: 'H2O',
    },
    {
      quiz: sampleQuiz2._id,
      text: 'Which gas do plants absorb from the atmosphere?',
      options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
      correctAnswer: 'Carbon Dioxide',
    },
    {
      quiz: sampleQuiz2._id,
      text: 'How many bones are in the adult human body?',
      options: ['206', '201', '196', '212'],
      correctAnswer: '206',
    },
  ];

  const createdQuestions1 = await Question.insertMany(questionsQuiz1);
  const createdQuestions2 = await Question.insertMany(questionsQuiz2);

  sampleQuiz1.questions = createdQuestions1.map((q) => q._id);
  sampleQuiz2.questions = createdQuestions2.map((q) => q._id);
  await sampleQuiz1.save();
  await sampleQuiz2.save();

  await Result.create({
    user: student._id,
    quiz: sampleQuiz1._id,
    score: 2,
    total: createdQuestions1.length,
    answers: [
      {
        question: createdQuestions1[0]._id,
        selectedAnswer: 'Mars',
        correctAnswer: 'Mars',
        isCorrect: true,
      },
      {
        question: createdQuestions1[1]._id,
        selectedAnswer: 'Indian Ocean',
        correctAnswer: 'Pacific Ocean',
        isCorrect: false,
      },
      {
        question: createdQuestions1[2]._id,
        selectedAnswer: 'Tokyo',
        correctAnswer: 'Tokyo',
        isCorrect: true,
      },
    ],
  });

  await Result.create({
    user: student._id,
    quiz: sampleQuiz2._id,
    score: 3,
    total: createdQuestions2.length,
    answers: [
      {
        question: createdQuestions2[0]._id,
        selectedAnswer: 'H2O',
        correctAnswer: 'H2O',
        isCorrect: true,
      },
      {
        question: createdQuestions2[1]._id,
        selectedAnswer: 'Carbon Dioxide',
        correctAnswer: 'Carbon Dioxide',
        isCorrect: true,
      },
      {
        question: createdQuestions2[2]._id,
        selectedAnswer: '206',
        correctAnswer: '206',
        isCorrect: true,
      },
    ],
  });

  console.log('Seed complete.');
  console.log(`Admin: ${admin.email} / ${adminPassword}`);
  console.log(`Student: ${normalEmail} / student123`);
  process.exit(0);
};

seedData().catch((error) => {
  console.error('Seed error:', error);
  process.exit(1);
});
