import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Student from '../models/Student.js';

dotenv.config();

const sampleStudents = [
  {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@university.edu',
    phone: '+91 98765 43210',
    studentId: 'STU2026001',
    department: 'Computer Science',
    academicYear: '3rd Year',
    gender: 'Male',
    address: '42 Tech Park Avenue, Bengaluru, Karnataka 560001',
    status: 'Active',
  },
  {
    name: 'Priya Patel',
    email: 'priya.patel@university.edu',
    phone: '+91 98234 56789',
    studentId: 'STU2026002',
    department: 'Computer Science',
    academicYear: '4th Year',
    gender: 'Female',
    address: '18 Lakeview Residency, Ahmedabad, Gujarat 380015',
    status: 'Active',
  },
  {
    name: 'Rohan Verma',
    email: 'rohan.verma@university.edu',
    phone: '+91 97123 45678',
    studentId: 'STU2026003',
    department: 'Information Technology',
    academicYear: '2nd Year',
    gender: 'Male',
    address: '75 Knowledge Enclave, Pune, Maharashtra 411004',
    status: 'Active',
  },
  {
    name: 'Ananya Iyer',
    email: 'ananya.iyer@university.edu',
    phone: '+91 99456 12340',
    studentId: 'STU2026004',
    department: 'Electronics',
    academicYear: '3rd Year',
    gender: 'Female',
    address: '12 Marina Crescent, Chennai, Tamil Nadu 600004',
    status: 'Active',
  },
  {
    name: 'Kabir Mehta',
    email: 'kabir.mehta@university.edu',
    phone: '+91 98111 22334',
    studentId: 'STU2026005',
    department: 'Mechanical',
    academicYear: '4th Year',
    gender: 'Male',
    address: '204 Heritage Apartments, Jaipur, Rajasthan 302001',
    status: 'Graduated',
  },
  {
    name: 'Sneha Nair',
    email: 'sneha.nair@university.edu',
    phone: '+91 97445 66778',
    studentId: 'STU2026006',
    department: 'Computer Science',
    academicYear: '1st Year',
    gender: 'Female',
    address: '9 Coconut Grove Lane, Kochi, Kerala 682001',
    status: 'Active',
  },
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@university.edu',
    phone: '+91 96543 21098',
    studentId: 'STU2026007',
    department: 'Civil',
    academicYear: '2nd Year',
    gender: 'Male',
    address: '56 Green Valley Sector 14, Chandigarh 160014',
    status: 'On Leave',
  },
  {
    name: 'Meera Krishnan',
    email: 'meera.krishnan@university.edu',
    phone: '+91 98901 34567',
    studentId: 'STU2026008',
    department: 'Information Technology',
    academicYear: '3rd Year',
    gender: 'Female',
    address: '303 Jubilee Hills Road, Hyderabad, Telangana 500033',
    status: 'Active',
  },
  {
    name: 'Aditya Deshmukh',
    email: 'aditya.deshmukh@university.edu',
    phone: '+91 97654 88990',
    studentId: 'STU2026009',
    department: 'Electronics',
    academicYear: '1st Year',
    gender: 'Male',
    address: '88 Shivaji Nagar, Nagpur, Maharashtra 440010',
    status: 'Inactive',
  },
  {
    name: 'Ishita Banerjee',
    email: 'ishita.banerjee@university.edu',
    phone: '+91 98300 77889',
    studentId: 'STU2026010',
    department: 'Computer Science',
    academicYear: '2nd Year',
    gender: 'Female',
    address: '15 Salt Lake Sector V, Kolkata, West Bengal 700091',
    status: 'Active',
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Student.deleteMany({});
    const inserted = await Student.insertMany(sampleStudents);

    console.log(`Successfully seeded ${inserted.length} student records into student_management.students.`);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
